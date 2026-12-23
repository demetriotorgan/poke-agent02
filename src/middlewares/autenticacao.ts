import type { NextFunction, Request, Response } from "express";

export function autenticarMcp(req: Request, res: Response, next: NextFunction): void {
    const tokenEsperado = process.env.MCP_TOKEN;
    const cabecalho = req.headers.authorization;

    if (!tokenEsperado || cabecalho !== `Bearer ${tokenEsperado}`) {
        res.status(401).json({
            sucesso: false,
            mensagem: "Não autorizado",
        });
        return;
    }

    next();
}