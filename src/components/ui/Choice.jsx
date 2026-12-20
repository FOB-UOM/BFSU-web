import { useLayoutEffect, useState } from 'react';
import * as Select from '@radix-ui/react-select';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';

export default function Choice({ field, value, onChange, labelId }) {
    const [open, setOpen] = useState(false);
    useLayoutEffect(() => {
        if (!open) return;
        // The listbox lives in a body portal. Keep the background, including
        // the skip link, out of the tab order while Radix hides it from AT.
        const root = document.getElementById('root');
        const previous = root.inert;
        root.inert = true;
        return () => { root.inert = previous; };
    }, [open]);
    const items = [{ id: 'all', label: field.allLabel || 'All' }, ...field.options];
    const current = items.find(item => String(item.id) === value);
    return (
        <Select.Root open={open} onOpenChange={setOpen} value={value} onValueChange={onChange}>
            <Select.Trigger className="choice-trigger" aria-labelledby={labelId} title={current?.label}>
                <Select.Value placeholder="Choose an option" />
                <Select.Icon asChild><ChevronDown size={17} aria-hidden /></Select.Icon>
            </Select.Trigger>
            <Select.Portal>
                <Select.Content position="popper" align="start" sideOffset={6} collisionPadding={12}
                    className="choice-sheet" aria-label={field.label}>
                    <Select.ScrollUpButton className="choice-scroll"><ChevronUp size={16} /></Select.ScrollUpButton>
                    <Select.Viewport className="choice-options">
                        {items.map(item => (
                            <Select.Item key={item.id} value={String(item.id)} className="choice-option">
                                <Select.ItemText>{item.label}</Select.ItemText>
                                <Select.ItemIndicator><Check size={16} strokeWidth={2.25} aria-hidden /></Select.ItemIndicator>
                            </Select.Item>
                        ))}
                    </Select.Viewport>
                    <Select.ScrollDownButton className="choice-scroll"><ChevronDown size={16} /></Select.ScrollDownButton>
                </Select.Content>
            </Select.Portal>
        </Select.Root>
    );
}
