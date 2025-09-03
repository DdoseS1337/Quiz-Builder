import { Plus } from "lucide-react";
import { useFieldArray as useFA } from "react-hook-form";

export function CheckboxEditor({ control, index, register, watch, err, inputClass }: any) {
  const { fields, append, remove } = useFA({ control, name: `questions.${index}.options` });
  const selected = new Set((watch(`questions.${index}.correct`) as string[]) ?? []);
  const optionsError = err(`questions.${index}.options`);
  const correctError = err(`questions.${index}.correct`);

  return (
    <div className="space-y-2">
      <label className="mb-1 block text-sm font-medium text-gray-700">Options</label>

      <div className="space-y-2">
        {fields.map((opt: any, j: number) => {
          const val = watch(`questions.${index}.options.${j}.value`) || "";
          return (
            <div key={opt.id} className="flex items-center gap-3">
              <div className="flex-1">
                <input
                  className={inputClass(!!err(`questions.${index}.options.${j}.label`))}
                  placeholder="Label"
                  {...register(`questions.${index}.options.${j}.label` as const)}
                  aria-invalid={!!err(`questions.${index}.options.${j}.label`)}
                />
                {err(`questions.${index}.options.${j}.label`)?.message && (
                  <p className="mt-1 text-sm text-red-600">
                    {String(err(`questions.${index}.options.${j}.label`)?.message)}
                  </p>
                )}
              </div>

              <div className="flex-1">
                <input
                  className={inputClass(!!err(`questions.${index}.options.${j}.value`))}
                  placeholder="Value"
                  {...register(`questions.${index}.options.${j}.value` as const)}
                  aria-invalid={!!err(`questions.${index}.options.${j}.value`)}
                />
                {err(`questions.${index}.options.${j}.value`)?.message && (
                  <p className="mt-1 text-sm text-red-600">
                    {String(err(`questions.${index}.options.${j}.value`)?.message)}
                  </p>
                )}
              </div>

              <label className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm shadow-sm hover:bg-gray-50 cursor-pointer">
                <input
                  type="checkbox"
                  value={val}
                  defaultChecked={selected.has(val)}
                  {...register(`questions.${index}.correct` as const)}
                  className="h-4 w-4 rounded border-gray-300 text-emerald-600 focus:ring-emerald-500"
                />
                <span className="text-gray-700">Correct</span>
              </label>

              <button type="button" className="btn" onClick={() => remove(j)} title="Remove option" aria-label="Remove">
                ×
              </button>
            </div>
          );
        })}
      </div>

      {/* errors */}
      {optionsError?.message && <p className="text-sm text-red-600">{String(optionsError.message)}</p>}
      {correctError?.message && <p className="text-sm text-red-600">{String(correctError.message)}</p>}

      <button
        type="button"
        className="btn inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3.5 py-2 text-sm shadow-sm transition hover:bg-gray-50"
        onClick={() => append({ label: "", value: "" })}
      >
        <Plus className="mr-1 size-4" />
        Add option
      </button>
    </div>
  );
}
