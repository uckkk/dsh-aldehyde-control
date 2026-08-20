import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "甲醛治理";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "aldehyde_control",
    description: "甲醛治理：按参数精确计算，返回明确建议。",
    parameters: {"months":{"type":"number","description":"已通风月数，默认1"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const months = Number(a.months || 1);
  return { output: { months, advice: months <= 3 ? "持续通风（至少3个月），活性炭勤换，甲醛检测合格再入住" : "保持通风+检测，孕妇儿童更需谨慎", note: "甲醛释放期3-15年，通风是最有效手段（无成本）。活性炭会饱和需2周换，绿植效果有限，除醛公司看资质。" } };
})(args),
  }));
}

export { apply, inject, name };
