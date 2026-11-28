"use client";

import { useActionState, useState } from "react";
import { updateBusinessRuleAction } from "@/server/actions";
import type { CurrentBusinessRule } from "@/modules/rules/queries";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { TextField } from "@/components/ui/text-field";

export function RulesConsole({ rules }: { rules: CurrentBusinessRule[] }) {
  const [state, action, pending] = useActionState(updateBusinessRuleAction, {
    error: "",
  });
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState(rules[0]?.ruleKey ?? "");
  const [value, setValue] = useState("");
  const rule = rules.find((item) => item.ruleKey === selected);

  return (
    <div className="grid gap-6">
      <div className="overflow-x-auto rounded-3xl border border-border">
        <table className="w-full min-w-[40rem] text-left text-sm">
          <caption className="sr-only">Current business rule version</caption>
          <thead className="bg-surface text-muted">
            <tr>
              <th scope="col" className="px-4 py-3 font-medium">Rule</th>
              <th scope="col" className="px-4 py-3 font-medium">Value</th>
              <th scope="col" className="px-4 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {rules.map((item) => (
              <tr key={item.ruleKey} className="border-t border-border">
                <th scope="row" className="px-4 py-3 font-medium">
                  <span className="block">{item.ruleKey}</span>
                  <span className="mt-1 block font-normal text-muted">
                    {item.description}
                  </span>
                </th>
                <td className="numeric px-4 py-3">{item.displayValue}</td>
                <td className="px-4 py-3">{item.approvalStatus}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form
        className="grid gap-4 rounded-3xl border border-border bg-surface p-6"
        onSubmit={(event) => {
          event.preventDefault();
          setOpen(true);
        }}
      >
        <h2 className="text-xl font-semibold">Record a new version</h2>
        <label className="grid gap-2 text-sm font-medium" htmlFor="ruleKey">
          Rule
          <select
            id="ruleKey"
            name="ruleKey"
            value={selected}
            onChange={(event) => setSelected(event.target.value)}
            className="min-h-11 rounded-2xl border border-border bg-background px-4 text-base"
          >
            {rules.map((item) => (
              <option key={item.ruleKey} value={item.ruleKey}>
                {item.ruleKey}
              </option>
            ))}
          </select>
        </label>
        <TextField
          label="New value"
          name="value"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          hint={rule ? `Unit: ${rule.unit}. Current: ${rule.displayValue}.` : undefined}
          error={state.error}
          required
        />
        <Button type="submit">Review change</Button>
      </form>
      <Dialog
        title="Save a new rule version?"
        open={open}
        onClose={() => setOpen(false)}
      >
        <p>
          This keeps the previous version. The approval status stays{" "}
          <strong>{rule?.approvalStatus}</strong>. A proposed default is not
          marked production-approved by saving it.
        </p>
        <form action={action} className="flex flex-wrap gap-3">
          <input type="hidden" name="ruleKey" value={selected} />
          <input type="hidden" name="value" value={value} />
          <Button type="submit" disabled={pending}>
            {pending ? "Saving" : "Save new version"}
          </Button>
          <Button type="button" variant="secondary" onClick={() => setOpen(false)}>
            Cancel
          </Button>
        </form>
      </Dialog>
    </div>
  );
}
