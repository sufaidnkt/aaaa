// src/common/middleware/validation.middleware.ts

import { Request, Response, NextFunction } from 'express';
import { ClassConstructor, plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

export function validateDto<T extends object>(dtoClass: ClassConstructor<T>, source: 'body' | 'query' = 'body') {
    return async (req: Request, res: Response, next: NextFunction) => {
        const data = source === 'body' ? req.body : req.query;
        const instance = plainToInstance(dtoClass, data);

        const errors = await validate(instance as object, {
            whitelist: true,
            forbidNonWhitelisted: true,
        });

        if (errors.length > 0) {
            const messages = errors.flatMap((e) =>
                Object.values(e.constraints || {}),
            );
            return res.status(400).json({
                success: false,
                statusCode: 400,
                message: messages,
            });
        }

        if (source === 'body') {
            req.body = instance;
        } else {
            Object.assign(req.query, instance); // <-- FIX
        }

        next();
    };
}
