-- Seeds the leadership table with the members and biographies supplied for
-- the initial build. Members with no biography yet are left with bio = null
-- and published = true (name + position only) until the administrator adds
-- a photo and full biography through /admin/leadership.

insert into public.leadership (slug, name, position, bio, sort_order) values
('onwubiko-agozino', 'Dr. Onwubiko (Biko) Agozino', 'President',
 'Dr. Onwubiko (Biko) Agozino is the President of FIRM and a Professor of Sociology and Africana Studies at Virginia Tech. He is the author/editor of eight books, including Community Policing in Nigeria (2021, winner of the Don Ohadike Book Prize 2024/2025), Routledge Handbook on Africana Criminologies (2020), Counter-Colonial Criminology (2003), and Black Women and the Criminal Justice System (1997, Routledge Revivals 2018). He was Founding Editor-in-Chief of the African Journal of Criminology and Justice Studies (2005-2022) and Founding Series Editor of the Ashgate Interdisciplinary Research Series in Ethnic, Gender and Class Relations (1997-2016). He is also Director-Producer of the award-winning documentaries "Shouters and the Control Freak Empire" (Best International Short Documentary, Columbia Gorge 2011) and "IE: Inclusive Excellence" (PBS). His honors include the Lifetime Achievement Award from the Division of Critical Criminology & Social Justice of the American Society of Criminology (2024), a Fulbright-Hays Group Study Abroad award to Tanzania (2024), the Amistad Award from CCSU (2020), the Excellence in Outreach and International Initiatives award from CLAHS, Virginia Tech (2021), and the title of Professor Extraordinarius at UNISA (2021-2024).',
 1),
('oko-elechi', 'Oko Elechi', 'Internal Auditor', null, 2),
('patrick-ibe', 'Dr. Patrick Ibe', 'Assistant Treasurer / Board Member',
 'Dr. Patrick Ibe is a professor and chair of a Department of Criminal Justice. He holds a bachelor''s and a master''s degree in criminal justice and a PhD in Political Science from Clark Atlanta University, Atlanta, Georgia. Dr. Ibe is co-founder and presently vice-president of the International Development Resource Organization, and also vice president of Albany Second Chance, a program dealing with the reintegration of ex-offenders into society. He has published papers in peer-reviewed journals and presented at the American Society of Criminology (ASC) and the Academy of Criminal Justice Sciences (ACJS). He currently serves as President of the African Criminology and Justice Association, and is a member of several professional bodies including the ASC, ACJS, and African Criminology and Justice Studies. His research areas include, but are not limited to, terrorism and re-entry. He co-authored the book Community Policing in Nigeria: Rationale, Principles, and Practice, and is a board member of FIRM.',
 3),
('charles-onochie-ochie', 'Dr. Charles Onochie Ochie, Sr. (Ogbuevi)', 'Assistant Secretary / Board Member',
 'Dr. Charles Onochie Ochie, Sr. (Ogbuevi), is a Professor of Criminal Justice and Dean of the Graduate School at Albany State University, where he also directs activities for a multimillion-dollar U.S. Department of Education HBCU grant. He previously served 18 years as Department Chair and Executive Director of Graduate Studies, contributing significantly to the development of ASU''s Forensic Science program and online graduate education. He holds a B.S. in Criminal Justice, an M.S. in Sociology, and a PhD in Sociology-Criminology. He is Founder of the Professor Charles Ochie Educational Foundation, Inc., and President and CEO of the International Development Resource Organization, Inc. He is also a Visiting Professor at Nnamdi Azikiwe University in Nigeria. His interests include criminal justice, forensic science, higher education, international development, and community empowerment.',
 4),
('chiedu-onyiloha', 'Fr. Chiedu A. Onyiloha, PhD', 'Public Relations and Liaison Officer',
 'Fr. Chiedu A. Onyiloha, PhD, is an Associate Professor of Religious Ethics and Contemporary Issues at the University of Port Harcourt, Nigeria. He holds a B.A. in Philosophy, a B.A. in Theology, an M.A. in Religious Studies, a PhD in Religious Ethics, and a Diploma in Library Studies. He is Founding Convener and President of the Nigerian Society of Religious Ethicists (NISRE), Founder and President of the Christian Legacy Initiative (CLI), and President of the Former Amichi Parish Vocation Association (FAPVA). He is also a Fellow of the Institute of Policy Management Development (IPMD), a Visiting Scholar to KU Leuven, Belgium, a Life Member of the Knights of Columbus (KofC), Orillia, Canada, and a Knight of Grace OSJ, Malta. In 2021, one of his works was listed in the anthology "Bibliography on Corruption and Anticorruption" by Harvard Law School, Cambridge, Massachusetts. His research interests include ethical themes in development and praxis, civics and biodiversity, the culture of life and the culture of death, information and communication technology, and postmodernity and social interactions.',
 5),
('hilda-uzokwe', 'Sr. Mary Hilda Uzokwe', 'Treasurer',
 'Sister Hilda has an academic background in Philosophy, Law, Criminal Justice and Criminology. She is a socio-legal scholar and an Adjunct Professor at Texas Southern University. Sister accepted to serve as a Board Member of FIRM because of her passion for the cause of justice, and continues to fight for justice, fairness and truth.',
 6),
('ifeanyi-ezeanya', 'Ifeanyi Ezeanya', 'Board Member', null, 7),
('nkiru-nzegwu', 'Nkiru Nzegwu', 'Board Member', null, 8),
('gloria-chuku', 'Gloria Chuku', 'Board Member', null, 9),
('chidi-odinkalu', 'Chidi Odinkalu', 'Legal Adviser to the Board', null, 10)
on conflict (slug) do nothing;

insert into public.publications (title, author, year, url, sort_order) values
('Nigeria-Biafra War E.Con.O.My: Reparative Justice for Stolen Wealth and the Case for National Atonement',
 'Onwubiko Agozino', '2026', null, 1)
on conflict do nothing;
