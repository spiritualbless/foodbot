import { MiddlewareFn } from  'telegraf';
import { IFoodContext } from  '../../types';

// stores session data per chat for the lifetime of the process
const sessions = new Map<number, IFoodContext['session']>();

/**
* Adds a session property to the user context that persists
* across requests from the same chat
* */
const  createSession: MiddlewareFn<IFoodContext> = async (ctx, next) => {
    const chatId = ctx.chat?.id;

    if (chatId === undefined) {
        ctx.session = {};

        return next();
    }

    if (!sessions.has(chatId)) {
        sessions.set(chatId, {});
    }

    ctx.session = sessions.get(chatId) as IFoodContext['session'];

    return  next();
};

export  default  createSession;
