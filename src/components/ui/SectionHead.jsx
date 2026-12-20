import React from 'react';
import { Typography } from './Typography';
import { Button } from './Button';
import { Reveal } from './Reveal';

/** Section opener: heading, optional lead and a quiet "view all" link aligned right on wide screens. */
export const SectionHead = ({ title, lead, to, linkLabel, id }) => (
    <Reveal className="mb-10 flex flex-col gap-5 sm:mb-14 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
            <Typography variant="h2" id={id}>{title}</Typography>
            {lead && <Typography variant="p" className="mt-4">{lead}</Typography>}
        </div>
        {to && <Button to={to} className="shrink-0 self-start md:self-end" variant="ghost" arrow>{linkLabel || 'View all'}</Button>}
    </Reveal>
);
