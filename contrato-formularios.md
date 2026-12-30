# Contrato para formularios

| Campo       | Tipo     | Obligatorio | Regla              | Texto de ayuda                    | Texto de error                                                     | Estados                         |
| ----------- | -------- | ----------- | ------------------ | --------------------------------- | ------------------------------------------------------------------ | ------------------------------- |
| Correo      | `email`  | Sí          | Formato de correo  | Lo usaremos solo para responderte | Escribe un correo con @, por ejemplo nombre@dominio.com            | Reposo, foco, relleno, inválido |
| Presupuesto | `number` | No          | `min` 0, `step` 50 | Importe aproximado en euros       | El presupuesto no puede ser negativo. Escribe 0 o un importe mayor | Reposo, foco, relleno, inválido |
| Nombre      | `text`   | si          | `maxlenght` 80     |                                   | solo puede contener 80 caracteres                                  | Reoso, foco, relleno, invalido  |
