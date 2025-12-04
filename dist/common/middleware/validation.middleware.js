"use strict";
// src/common/middleware/validation.middleware.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateDto = validateDto;
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
function validateDto(dtoClass, source = 'body') {
    return async (req, res, next) => {
        const data = source === 'body' ? req.body : req.query;
        const instance = (0, class_transformer_1.plainToInstance)(dtoClass, data);
        const errors = await (0, class_validator_1.validate)(instance, {
            whitelist: true,
            forbidNonWhitelisted: true,
        });
        if (errors.length > 0) {
            const messages = errors.flatMap((e) => Object.values(e.constraints || {}));
            return res.status(400).json({
                success: false,
                statusCode: 400,
                message: messages,
            });
        }
        if (source === 'body') {
            req.body = instance;
        }
        else {
            Object.assign(req.query, instance); // <-- FIX
        }
        next();
    };
}
