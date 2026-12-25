-- Reorders the public-facing leadership list: principal officers first
-- (President, Vice President, Secretary, Treasurer -- in that order, where
-- they exist), then the Assistant roles, then the remaining officers/board
-- members, with the Legal Adviser last since he is not a Board member.
-- Idempotent: safe to run even if sort_order already matches.

update public.leadership set sort_order = 1 where slug = 'onwubiko-agozino'; -- President
update public.leadership set sort_order = 2 where slug = 'hilda-uzokwe';     -- Treasurer
update public.leadership set sort_order = 3 where slug = 'charles-onochie-ochie'; -- Assistant Secretary / Board Member
update public.leadership set sort_order = 4 where slug = 'patrick-ibe';      -- Assistant Treasurer / Board Member
update public.leadership set sort_order = 5 where slug = 'oko-elechi';       -- Internal Auditor
update public.leadership set sort_order = 6 where slug = 'chiedu-onyiloha';  -- Public Relations and Liaison Officer
update public.leadership set sort_order = 7 where slug = 'ifeanyi-ezeanya';  -- Board Member
update public.leadership set sort_order = 8 where slug = 'nkiru-nzegwu';     -- Board Member
update public.leadership set sort_order = 9 where slug = 'gloria-chuku';     -- Board Member
update public.leadership set sort_order = 10 where slug = 'chidi-odinkalu';  -- Legal Adviser to the Board (last)
