--
-- PostgreSQL database dump
--

\restrict KK8Y5w1XgkWVq898SYfXW5pP27mOKwwEHsIlVCdawbCNRbE7jzwerhaevQXZvlc

-- Dumped from database version 18.1
-- Dumped by pg_dump version 18.1

-- Started on 2026-03-16 00:32:01

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 232 (class 1259 OID 16879)
-- Name: attendees; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.attendees (
    attendee_id integer NOT NULL,
    ticket_id integer,
    full_name character varying(100),
    email character varying(100),
    phone character varying(20)
);


ALTER TABLE public.attendees OWNER TO postgres;

--
-- TOC entry 231 (class 1259 OID 16878)
-- Name: attendees_attendee_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.attendees_attendee_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.attendees_attendee_id_seq OWNER TO postgres;

--
-- TOC entry 5101 (class 0 OID 0)
-- Dependencies: 231
-- Name: attendees_attendee_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.attendees_attendee_id_seq OWNED BY public.attendees.attendee_id;


--
-- TOC entry 226 (class 1259 OID 16840)
-- Name: event_venue; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.event_venue (
    event_venue_id integer NOT NULL,
    event_id integer,
    venue_id integer
);


ALTER TABLE public.event_venue OWNER TO postgres;

--
-- TOC entry 225 (class 1259 OID 16839)
-- Name: event_venue_event_venue_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.event_venue_event_venue_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.event_venue_event_venue_id_seq OWNER TO postgres;

--
-- TOC entry 5102 (class 0 OID 0)
-- Dependencies: 225
-- Name: event_venue_event_venue_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.event_venue_event_venue_id_seq OWNED BY public.event_venue.event_venue_id;


--
-- TOC entry 224 (class 1259 OID 16825)
-- Name: events; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.events (
    event_id integer NOT NULL,
    organizer_id integer,
    event_name character varying(150),
    description text,
    event_date date
);


ALTER TABLE public.events OWNER TO postgres;

--
-- TOC entry 223 (class 1259 OID 16824)
-- Name: events_event_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.events_event_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.events_event_id_seq OWNER TO postgres;

--
-- TOC entry 5103 (class 0 OID 0)
-- Dependencies: 223
-- Name: events_event_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.events_event_id_seq OWNED BY public.events.event_id;


--
-- TOC entry 236 (class 1259 OID 16905)
-- Name: feedback; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.feedback (
    feedback_id integer NOT NULL,
    attendee_id integer,
    rating integer,
    comment text,
    feedback_date timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.feedback OWNER TO postgres;

--
-- TOC entry 235 (class 1259 OID 16904)
-- Name: feedback_feedback_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.feedback_feedback_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.feedback_feedback_id_seq OWNER TO postgres;

--
-- TOC entry 5104 (class 0 OID 0)
-- Dependencies: 235
-- Name: feedback_feedback_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.feedback_feedback_id_seq OWNED BY public.feedback.feedback_id;


--
-- TOC entry 220 (class 1259 OID 16807)
-- Name: organizers; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.organizers (
    organizer_id integer NOT NULL,
    organizer_name character varying(100),
    email character varying(100),
    phone character varying(20),
    company_name character varying(100)
);


ALTER TABLE public.organizers OWNER TO postgres;

--
-- TOC entry 219 (class 1259 OID 16806)
-- Name: organizers_organizer_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.organizers_organizer_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.organizers_organizer_id_seq OWNER TO postgres;

--
-- TOC entry 5105 (class 0 OID 0)
-- Dependencies: 219
-- Name: organizers_organizer_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.organizers_organizer_id_seq OWNED BY public.organizers.organizer_id;


--
-- TOC entry 228 (class 1259 OID 16853)
-- Name: schedules; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.schedules (
    schedule_id integer NOT NULL,
    event_id integer,
    activity_name character varying(150),
    start_time time without time zone,
    end_time time without time zone
);


ALTER TABLE public.schedules OWNER TO postgres;

--
-- TOC entry 227 (class 1259 OID 16852)
-- Name: schedules_schedule_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.schedules_schedule_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.schedules_schedule_id_seq OWNER TO postgres;

--
-- TOC entry 5106 (class 0 OID 0)
-- Dependencies: 227
-- Name: schedules_schedule_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.schedules_schedule_id_seq OWNED BY public.schedules.schedule_id;


--
-- TOC entry 234 (class 1259 OID 16892)
-- Name: sponsors; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.sponsors (
    sponsor_id integer NOT NULL,
    event_id integer,
    sponsor_name character varying(150),
    sponsor_level character varying(50)
);


ALTER TABLE public.sponsors OWNER TO postgres;

--
-- TOC entry 233 (class 1259 OID 16891)
-- Name: sponsors_sponsor_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.sponsors_sponsor_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.sponsors_sponsor_id_seq OWNER TO postgres;

--
-- TOC entry 5107 (class 0 OID 0)
-- Dependencies: 233
-- Name: sponsors_sponsor_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.sponsors_sponsor_id_seq OWNED BY public.sponsors.sponsor_id;


--
-- TOC entry 230 (class 1259 OID 16866)
-- Name: tickets; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.tickets (
    ticket_id integer NOT NULL,
    event_id integer,
    ticket_type character varying(50),
    price numeric(10,2),
    quantity integer
);


ALTER TABLE public.tickets OWNER TO postgres;

--
-- TOC entry 229 (class 1259 OID 16865)
-- Name: tickets_ticket_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.tickets_ticket_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.tickets_ticket_id_seq OWNER TO postgres;

--
-- TOC entry 5108 (class 0 OID 0)
-- Dependencies: 229
-- Name: tickets_ticket_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.tickets_ticket_id_seq OWNED BY public.tickets.ticket_id;


--
-- TOC entry 222 (class 1259 OID 16815)
-- Name: venues; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.venues (
    venue_id integer NOT NULL,
    venue_name character varying(150),
    address text,
    city character varying(100),
    capacity integer
);


ALTER TABLE public.venues OWNER TO postgres;

--
-- TOC entry 221 (class 1259 OID 16814)
-- Name: venues_venue_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.venues_venue_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.venues_venue_id_seq OWNER TO postgres;

--
-- TOC entry 5109 (class 0 OID 0)
-- Dependencies: 221
-- Name: venues_venue_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.venues_venue_id_seq OWNED BY public.venues.venue_id;


--
-- TOC entry 4902 (class 2604 OID 16882)
-- Name: attendees attendee_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.attendees ALTER COLUMN attendee_id SET DEFAULT nextval('public.attendees_attendee_id_seq'::regclass);


--
-- TOC entry 4899 (class 2604 OID 16843)
-- Name: event_venue event_venue_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_venue ALTER COLUMN event_venue_id SET DEFAULT nextval('public.event_venue_event_venue_id_seq'::regclass);


--
-- TOC entry 4898 (class 2604 OID 16828)
-- Name: events event_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.events ALTER COLUMN event_id SET DEFAULT nextval('public.events_event_id_seq'::regclass);


--
-- TOC entry 4904 (class 2604 OID 16908)
-- Name: feedback feedback_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.feedback ALTER COLUMN feedback_id SET DEFAULT nextval('public.feedback_feedback_id_seq'::regclass);


--
-- TOC entry 4896 (class 2604 OID 16810)
-- Name: organizers organizer_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.organizers ALTER COLUMN organizer_id SET DEFAULT nextval('public.organizers_organizer_id_seq'::regclass);


--
-- TOC entry 4900 (class 2604 OID 16856)
-- Name: schedules schedule_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.schedules ALTER COLUMN schedule_id SET DEFAULT nextval('public.schedules_schedule_id_seq'::regclass);


--
-- TOC entry 4903 (class 2604 OID 16895)
-- Name: sponsors sponsor_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sponsors ALTER COLUMN sponsor_id SET DEFAULT nextval('public.sponsors_sponsor_id_seq'::regclass);


--
-- TOC entry 4901 (class 2604 OID 16869)
-- Name: tickets ticket_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tickets ALTER COLUMN ticket_id SET DEFAULT nextval('public.tickets_ticket_id_seq'::regclass);


--
-- TOC entry 4897 (class 2604 OID 16818)
-- Name: venues venue_id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.venues ALTER COLUMN venue_id SET DEFAULT nextval('public.venues_venue_id_seq'::regclass);


--
-- TOC entry 5091 (class 0 OID 16879)
-- Dependencies: 232
-- Data for Name: attendees; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.attendees (attendee_id, ticket_id, full_name, email, phone) FROM stdin;
1	1	User1	user1@email.com	0820000001
2	2	User2	user2@email.com	0820000002
3	3	User3	user3@email.com	0820000003
4	4	User4	user4@email.com	0820000004
5	5	User5	user5@email.com	0820000005
6	6	User6	user6@email.com	0820000006
7	7	User7	user7@email.com	0820000007
8	8	User8	user8@email.com	0820000008
9	9	User9	user9@email.com	0820000009
10	10	User10	user10@email.com	0820000010
11	11	User11	user11@email.com	0820000011
12	12	User12	user12@email.com	0820000012
13	13	User13	user13@email.com	0820000013
14	14	User14	user14@email.com	0820000014
15	15	User15	user15@email.com	0820000015
16	16	User16	user16@email.com	0820000016
17	17	User17	user17@email.com	0820000017
18	18	User18	user18@email.com	0820000018
19	19	User19	user19@email.com	0820000019
20	20	User20	user20@email.com	0820000020
\.


--
-- TOC entry 5085 (class 0 OID 16840)
-- Dependencies: 226
-- Data for Name: event_venue; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.event_venue (event_venue_id, event_id, venue_id) FROM stdin;
1	1	1
2	2	2
3	3	3
4	4	4
5	5	5
6	6	6
7	7	7
8	8	8
9	9	9
10	10	10
11	11	11
12	12	12
13	13	13
14	14	14
15	15	15
16	16	16
17	17	17
18	18	18
19	19	19
20	20	20
\.


--
-- TOC entry 5083 (class 0 OID 16825)
-- Dependencies: 224
-- Data for Name: events; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.events (event_id, organizer_id, event_name, description, event_date) FROM stdin;
1	1	Event1	Description1	2026-08-01
2	2	Event2	Description2	2026-08-02
3	3	Event3	Description3	2026-08-03
4	4	Event4	Description4	2026-08-04
5	5	Event5	Description5	2026-08-05
6	6	Event6	Description6	2026-08-06
7	7	Event7	Description7	2026-08-07
8	8	Event8	Description8	2026-08-08
9	9	Event9	Description9	2026-08-09
10	10	Event10	Description10	2026-08-10
11	11	Event11	Description11	2026-08-11
12	12	Event12	Description12	2026-08-12
13	13	Event13	Description13	2026-08-13
14	14	Event14	Description14	2026-08-14
15	15	Event15	Description15	2026-08-15
16	16	Event16	Description16	2026-08-16
17	17	Event17	Description17	2026-08-17
18	18	Event18	Description18	2026-08-18
19	19	Event19	Description19	2026-08-19
20	20	Event20	Description20	2026-08-20
\.


--
-- TOC entry 5095 (class 0 OID 16905)
-- Dependencies: 236
-- Data for Name: feedback; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.feedback (feedback_id, attendee_id, rating, comment, feedback_date) FROM stdin;
1	1	5	Great event	2026-03-16 00:19:56.460988
2	2	4	Very good	2026-03-16 00:19:56.460988
3	3	5	Amazing	2026-03-16 00:19:56.460988
4	4	4	Nice event	2026-03-16 00:19:56.460988
5	5	3	Good	2026-03-16 00:19:56.460988
6	6	5	Excellent	2026-03-16 00:19:56.460988
7	7	4	Well organized	2026-03-16 00:19:56.460988
8	8	5	Loved it	2026-03-16 00:19:56.460988
9	9	4	Great speakers	2026-03-16 00:19:56.460988
10	10	5	Fantastic	2026-03-16 00:19:56.460988
11	11	4	Interesting	2026-03-16 00:19:56.460988
12	12	5	Super	2026-03-16 00:19:56.460988
13	13	4	Good experience	2026-03-16 00:19:56.460988
14	14	5	Very nice	2026-03-16 00:19:56.460988
15	15	4	Enjoyed	2026-03-16 00:19:56.460988
16	16	5	Perfect	2026-03-16 00:19:56.460988
17	17	4	Good job	2026-03-16 00:19:56.460988
18	18	5	Impressive	2026-03-16 00:19:56.460988
19	19	4	Great atmosphere	2026-03-16 00:19:56.460988
20	20	5	Outstanding	2026-03-16 00:19:56.460988
\.


--
-- TOC entry 5079 (class 0 OID 16807)
-- Dependencies: 220
-- Data for Name: organizers; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.organizers (organizer_id, organizer_name, email, phone, company_name) FROM stdin;
1	Organizer1	org1@email.com	0810000001	Company1
2	Organizer2	org2@email.com	0810000002	Company2
3	Organizer3	org3@email.com	0810000003	Company3
4	Organizer4	org4@email.com	0810000004	Company4
5	Organizer5	org5@email.com	0810000005	Company5
6	Organizer6	org6@email.com	0810000006	Company6
7	Organizer7	org7@email.com	0810000007	Company7
8	Organizer8	org8@email.com	0810000008	Company8
9	Organizer9	org9@email.com	0810000009	Company9
10	Organizer10	org10@email.com	0810000010	Company10
11	Organizer11	org11@email.com	0810000011	Company11
12	Organizer12	org12@email.com	0810000012	Company12
13	Organizer13	org13@email.com	0810000013	Company13
14	Organizer14	org14@email.com	0810000014	Company14
15	Organizer15	org15@email.com	0810000015	Company15
16	Organizer16	org16@email.com	0810000016	Company16
17	Organizer17	org17@email.com	0810000017	Company17
18	Organizer18	org18@email.com	0810000018	Company18
19	Organizer19	org19@email.com	0810000019	Company19
20	Organizer20	org20@email.com	0810000020	Company20
\.


--
-- TOC entry 5087 (class 0 OID 16853)
-- Dependencies: 228
-- Data for Name: schedules; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.schedules (schedule_id, event_id, activity_name, start_time, end_time) FROM stdin;
1	1	Opening Ceremony	09:00:00	10:00:00
2	2	Guest Speaker Session	10:00:00	11:00:00
3	3	Workshop AI	11:00:00	12:00:00
4	4	Lunch Break	12:00:00	13:00:00
5	5	Tech Panel Discussion	13:00:00	14:00:00
6	6	Startup Pitch	14:00:00	15:00:00
7	7	Networking Session	15:00:00	16:00:00
8	8	Product Demo	16:00:00	17:00:00
9	9	Closing Ceremony	17:00:00	18:00:00
10	10	Music Performance	18:00:00	19:00:00
11	11	Opening Speech	09:00:00	10:00:00
12	12	Marketing Talk	10:00:00	11:00:00
13	13	Coding Workshop	11:00:00	12:00:00
14	14	Lunch Break	12:00:00	13:00:00
15	15	Business Seminar	13:00:00	14:00:00
16	16	Innovation Talk	14:00:00	15:00:00
17	17	Startup Networking	15:00:00	16:00:00
18	18	Product Showcase	16:00:00	17:00:00
19	19	Awards Ceremony	17:00:00	18:00:00
20	20	Closing Party	18:00:00	19:00:00
\.


--
-- TOC entry 5093 (class 0 OID 16892)
-- Dependencies: 234
-- Data for Name: sponsors; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.sponsors (sponsor_id, event_id, sponsor_name, sponsor_level) FROM stdin;
1	1	Sponsor1	Gold
2	2	Sponsor2	Gold
3	3	Sponsor3	Gold
4	4	Sponsor4	Gold
5	5	Sponsor5	Gold
6	6	Sponsor6	Gold
7	7	Sponsor7	Gold
8	8	Sponsor8	Gold
9	9	Sponsor9	Gold
10	10	Sponsor10	Gold
11	11	Sponsor11	Gold
12	12	Sponsor12	Gold
13	13	Sponsor13	Gold
14	14	Sponsor14	Gold
15	15	Sponsor15	Gold
16	16	Sponsor16	Gold
17	17	Sponsor17	Gold
18	18	Sponsor18	Gold
19	19	Sponsor19	Gold
20	20	Sponsor20	Gold
\.


--
-- TOC entry 5089 (class 0 OID 16866)
-- Dependencies: 230
-- Data for Name: tickets; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.tickets (ticket_id, event_id, ticket_type, price, quantity) FROM stdin;
1	1	VIP	1500.00	100
2	2	VIP	1500.00	100
3	3	VIP	1500.00	100
4	4	VIP	1500.00	100
5	5	VIP	1500.00	100
6	6	VIP	1500.00	100
7	7	VIP	1500.00	100
8	8	VIP	1500.00	100
9	9	VIP	1500.00	100
10	10	VIP	1500.00	100
11	11	VIP	1500.00	100
12	12	VIP	1500.00	100
13	13	VIP	1500.00	100
14	14	VIP	1500.00	100
15	15	VIP	1500.00	100
16	16	VIP	1500.00	100
17	17	VIP	1500.00	100
18	18	VIP	1500.00	100
19	19	VIP	1500.00	100
20	20	VIP	1500.00	100
\.


--
-- TOC entry 5081 (class 0 OID 16815)
-- Dependencies: 222
-- Data for Name: venues; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.venues (venue_id, venue_name, address, city, capacity) FROM stdin;
1	Venue1	Bangkok	Bangkok	500
2	Venue2	Bangkok	Bangkok	600
3	Venue3	Bangkok	Bangkok	700
4	Venue4	Bangkok	Bangkok	800
5	Venue5	Bangkok	Bangkok	900
6	Venue6	Bangkok	Bangkok	1000
7	Venue7	Bangkok	Bangkok	1100
8	Venue8	Bangkok	Bangkok	1200
9	Venue9	Bangkok	Bangkok	1300
10	Venue10	Bangkok	Bangkok	1400
11	Venue11	Bangkok	Bangkok	1500
12	Venue12	Bangkok	Bangkok	1600
13	Venue13	Bangkok	Bangkok	1700
14	Venue14	Bangkok	Bangkok	1800
15	Venue15	Bangkok	Bangkok	1900
16	Venue16	Bangkok	Bangkok	2000
17	Venue17	Bangkok	Bangkok	2100
18	Venue18	Bangkok	Bangkok	2200
19	Venue19	Bangkok	Bangkok	2300
20	Venue20	Bangkok	Bangkok	2400
\.


--
-- TOC entry 5110 (class 0 OID 0)
-- Dependencies: 231
-- Name: attendees_attendee_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.attendees_attendee_id_seq', 20, true);


--
-- TOC entry 5111 (class 0 OID 0)
-- Dependencies: 225
-- Name: event_venue_event_venue_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.event_venue_event_venue_id_seq', 20, true);


--
-- TOC entry 5112 (class 0 OID 0)
-- Dependencies: 223
-- Name: events_event_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.events_event_id_seq', 20, true);


--
-- TOC entry 5113 (class 0 OID 0)
-- Dependencies: 235
-- Name: feedback_feedback_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.feedback_feedback_id_seq', 20, true);


--
-- TOC entry 5114 (class 0 OID 0)
-- Dependencies: 219
-- Name: organizers_organizer_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.organizers_organizer_id_seq', 20, true);


--
-- TOC entry 5115 (class 0 OID 0)
-- Dependencies: 227
-- Name: schedules_schedule_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.schedules_schedule_id_seq', 20, true);


--
-- TOC entry 5116 (class 0 OID 0)
-- Dependencies: 233
-- Name: sponsors_sponsor_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.sponsors_sponsor_id_seq', 20, true);


--
-- TOC entry 5117 (class 0 OID 0)
-- Dependencies: 229
-- Name: tickets_ticket_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.tickets_ticket_id_seq', 20, true);


--
-- TOC entry 5118 (class 0 OID 0)
-- Dependencies: 221
-- Name: venues_venue_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.venues_venue_id_seq', 20, true);


--
-- TOC entry 4919 (class 2606 OID 16885)
-- Name: attendees attendees_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.attendees
    ADD CONSTRAINT attendees_pkey PRIMARY KEY (attendee_id);


--
-- TOC entry 4913 (class 2606 OID 16846)
-- Name: event_venue event_venue_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_venue
    ADD CONSTRAINT event_venue_pkey PRIMARY KEY (event_venue_id);


--
-- TOC entry 4911 (class 2606 OID 16833)
-- Name: events events_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_pkey PRIMARY KEY (event_id);


--
-- TOC entry 4923 (class 2606 OID 16914)
-- Name: feedback feedback_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.feedback
    ADD CONSTRAINT feedback_pkey PRIMARY KEY (feedback_id);


--
-- TOC entry 4907 (class 2606 OID 16813)
-- Name: organizers organizers_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.organizers
    ADD CONSTRAINT organizers_pkey PRIMARY KEY (organizer_id);


--
-- TOC entry 4915 (class 2606 OID 16859)
-- Name: schedules schedules_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.schedules
    ADD CONSTRAINT schedules_pkey PRIMARY KEY (schedule_id);


--
-- TOC entry 4921 (class 2606 OID 16898)
-- Name: sponsors sponsors_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sponsors
    ADD CONSTRAINT sponsors_pkey PRIMARY KEY (sponsor_id);


--
-- TOC entry 4917 (class 2606 OID 16872)
-- Name: tickets tickets_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tickets
    ADD CONSTRAINT tickets_pkey PRIMARY KEY (ticket_id);


--
-- TOC entry 4909 (class 2606 OID 16823)
-- Name: venues venues_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.venues
    ADD CONSTRAINT venues_pkey PRIMARY KEY (venue_id);


--
-- TOC entry 4928 (class 2606 OID 16886)
-- Name: attendees attendees_ticket_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.attendees
    ADD CONSTRAINT attendees_ticket_id_fkey FOREIGN KEY (ticket_id) REFERENCES public.tickets(ticket_id);


--
-- TOC entry 4925 (class 2606 OID 16847)
-- Name: event_venue event_venue_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.event_venue
    ADD CONSTRAINT event_venue_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(event_id);


--
-- TOC entry 4924 (class 2606 OID 16834)
-- Name: events events_organizer_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.events
    ADD CONSTRAINT events_organizer_id_fkey FOREIGN KEY (organizer_id) REFERENCES public.organizers(organizer_id);


--
-- TOC entry 4930 (class 2606 OID 16915)
-- Name: feedback feedback_attendee_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.feedback
    ADD CONSTRAINT feedback_attendee_id_fkey FOREIGN KEY (attendee_id) REFERENCES public.attendees(attendee_id);


--
-- TOC entry 4926 (class 2606 OID 16860)
-- Name: schedules schedules_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.schedules
    ADD CONSTRAINT schedules_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(event_id);


--
-- TOC entry 4929 (class 2606 OID 16899)
-- Name: sponsors sponsors_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sponsors
    ADD CONSTRAINT sponsors_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(event_id);


--
-- TOC entry 4927 (class 2606 OID 16873)
-- Name: tickets tickets_event_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.tickets
    ADD CONSTRAINT tickets_event_id_fkey FOREIGN KEY (event_id) REFERENCES public.events(event_id);


-- Completed on 2026-03-16 00:32:01

--
-- PostgreSQL database dump complete
--

\unrestrict KK8Y5w1XgkWVq898SYfXW5pP27mOKwwEHsIlVCdawbCNRbE7jzwerhaevQXZvlc

