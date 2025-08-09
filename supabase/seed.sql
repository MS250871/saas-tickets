SET session_replication_role = replica;

--
-- PostgreSQL database dump
--

-- Dumped from database version 17.4
-- Dumped by pg_dump version 17.4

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

--
-- Data for Name: audit_log_entries; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."audit_log_entries" ("instance_id", "id", "payload", "created_at", "ip_address") VALUES
	('00000000-0000-0000-0000-000000000000', '14553e37-9e90-4b56-867e-611bf85aefdd', '{"action":"user_signedup","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"team","traits":{"provider":"email","user_email":"munir@domain.com","user_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","user_phone":""}}', '2025-08-05 15:14:30.836239+00', ''),
	('00000000-0000-0000-0000-000000000000', '54099ca9-f1f8-4a21-a3ad-42b8e4f429a2', '{"action":"user_signedup","actor_id":"00000000-0000-0000-0000-000000000000","actor_username":"service_role","actor_via_sso":false,"log_type":"team","traits":{"provider":"email","user_email":"icecream@cooldomain.in","user_id":"c6724b0f-af3b-4158-9954-d51b7670e614","user_phone":""}}', '2025-08-05 15:15:28.881864+00', ''),
	('00000000-0000-0000-0000-000000000000', '9e0d1611-cd3a-42fe-b44c-fe2d4182577b', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2025-08-05 15:38:17.789823+00', ''),
	('00000000-0000-0000-0000-000000000000', '4079e360-7bf9-4b74-ba74-03852e6c2eb6', '{"action":"token_refreshed","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-05 22:17:58.658881+00', ''),
	('00000000-0000-0000-0000-000000000000', 'bee3e7c8-5102-4d91-99ec-0dcebfba45e9', '{"action":"token_revoked","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-05 22:17:58.659535+00', ''),
	('00000000-0000-0000-0000-000000000000', '3b181add-3218-4c84-8c73-366013673bc1', '{"action":"token_refreshed","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-05 23:36:59.934351+00', ''),
	('00000000-0000-0000-0000-000000000000', '34d1cf65-9866-4ef3-bcf3-bb019f640aba', '{"action":"token_revoked","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-05 23:36:59.934843+00', ''),
	('00000000-0000-0000-0000-000000000000', 'ca4d93c4-d9f8-41e1-9887-84872f3ca6b1', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-05 23:51:34.215378+00', ''),
	('00000000-0000-0000-0000-000000000000', 'd4bcbdef-a5e8-4418-bb2b-71a08be6dbb7', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2025-08-05 23:51:51.148632+00', ''),
	('00000000-0000-0000-0000-000000000000', '2e4f6ad9-aa02-4757-bd9e-9131bddb7ff0', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 00:01:54.630182+00', ''),
	('00000000-0000-0000-0000-000000000000', 'de1589c9-c338-4130-88f0-25016d815a34', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2025-08-06 00:02:20.78258+00', ''),
	('00000000-0000-0000-0000-000000000000', 'a3fd4d5e-b8da-40d8-aa45-ff12bb1184ae', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 00:53:22.43169+00', ''),
	('00000000-0000-0000-0000-000000000000', '7de22093-0140-498b-9fed-dfe98f88207d', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 00:58:24.939528+00', ''),
	('00000000-0000-0000-0000-000000000000', '3e6a96e7-1203-44b4-bb09-5e400063b41d', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 00:59:29.206449+00', ''),
	('00000000-0000-0000-0000-000000000000', 'e258e773-1e0e-4eb7-a0cc-a8870d53df11', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 01:57:14.857923+00', ''),
	('00000000-0000-0000-0000-000000000000', 'e3b76d50-a3d7-4b56-b367-232e2a17be5a', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 01:57:22.970555+00', ''),
	('00000000-0000-0000-0000-000000000000', '82d906c4-e594-4eec-8500-d8b959c8fad8', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account","traits":{"provider_type":"magiclink"}}', '2025-08-06 01:57:23.97469+00', ''),
	('00000000-0000-0000-0000-000000000000', 'b9bc764b-3721-41a9-a907-6e19bfabf742', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 01:59:51.781045+00', ''),
	('00000000-0000-0000-0000-000000000000', '9fb59906-c999-4f06-9f0d-cd83de4d2b1c', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 02:00:20.431299+00', ''),
	('00000000-0000-0000-0000-000000000000', '4a04ef20-5aa8-4a5a-ad58-746ff6047b5c', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 02:00:28.367698+00', ''),
	('00000000-0000-0000-0000-000000000000', '3b0bcb41-d242-4064-ba32-d5b6af030d0b', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account","traits":{"provider_type":"magiclink"}}', '2025-08-06 02:00:29.359846+00', ''),
	('00000000-0000-0000-0000-000000000000', '73ac9256-e546-413b-9030-ff1afd2d3cb1', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 03:05:25.683327+00', ''),
	('00000000-0000-0000-0000-000000000000', '825dd825-f699-4009-b639-3aeb4a3e7564', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 03:13:56.307101+00', ''),
	('00000000-0000-0000-0000-000000000000', 'f602f2d8-6865-4715-bc58-68051d99f0b8', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 03:15:24.029241+00', ''),
	('00000000-0000-0000-0000-000000000000', 'ff0c34db-6ddd-457a-9246-f91896e8140f', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 03:15:32.908647+00', ''),
	('00000000-0000-0000-0000-000000000000', '8498c935-18cb-4625-bb24-fc1d69290799', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 03:54:51.232459+00', ''),
	('00000000-0000-0000-0000-000000000000', '329b957b-5350-469e-868a-bd1d6fd2cfde', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 03:55:06.284444+00', ''),
	('00000000-0000-0000-0000-000000000000', 'd9498349-1e79-416b-a98a-6347ce34e8cd', '{"action":"token_refreshed","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-06 04:34:54.553222+00', ''),
	('00000000-0000-0000-0000-000000000000', '5a961dc0-f56b-4416-9d78-d25f7053f6d4', '{"action":"token_revoked","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-06 04:34:54.553714+00', ''),
	('00000000-0000-0000-0000-000000000000', 'eabd6aa8-c9b0-4b39-980f-b917f4bf2aa3', '{"action":"token_refreshed","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-06 05:43:14.441075+00', ''),
	('00000000-0000-0000-0000-000000000000', '7de52b5a-306c-4b3f-ba04-7e97b3a44e5c', '{"action":"token_revoked","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-06 05:43:14.441677+00', ''),
	('00000000-0000-0000-0000-000000000000', '1fda9a30-c3e4-4d4c-956d-9e454fcfbe77', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 05:43:46.693911+00', ''),
	('00000000-0000-0000-0000-000000000000', '22292c41-7211-4f27-8c4b-bdc84d35160f', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2025-08-06 07:38:30.435572+00', ''),
	('00000000-0000-0000-0000-000000000000', '382f29c0-c228-4c75-bb39-0beaaeb714f5', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 07:38:53.151219+00', ''),
	('00000000-0000-0000-0000-000000000000', '798b4dbe-6f81-48fb-922a-0fd7ccfd940c', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 08:26:55.030839+00', ''),
	('00000000-0000-0000-0000-000000000000', '8e75a86f-c436-42cd-bb23-6a48a3b7f4f8', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 08:30:34.447902+00', ''),
	('00000000-0000-0000-0000-000000000000', '31b2b902-8eef-46e1-8212-6c0be7380020', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 08:30:43.40066+00', ''),
	('00000000-0000-0000-0000-000000000000', '1c459f02-0cc4-4652-a63a-fe6bfd8eb239', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 08:30:53.023992+00', ''),
	('00000000-0000-0000-0000-000000000000', '443aa7c2-6811-48a6-b5ac-0c106cbec4ec', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 08:31:10.015794+00', ''),
	('00000000-0000-0000-0000-000000000000', 'c208ab4a-b5f2-48f7-9091-9184f43c0bf5', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 08:31:20.558701+00', ''),
	('00000000-0000-0000-0000-000000000000', 'b247b2d3-1ed5-4982-b975-4d8d83698c17', '{"action":"token_refreshed","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-06 08:41:59.649858+00', ''),
	('00000000-0000-0000-0000-000000000000', '2c7c00b5-964d-495e-a469-011aabe9017c', '{"action":"token_revoked","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-06 08:41:59.650441+00', ''),
	('00000000-0000-0000-0000-000000000000', 'e07a8103-7b80-475c-b5b9-cce648f2a370', '{"action":"token_refreshed","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-06 09:55:53.520024+00', ''),
	('00000000-0000-0000-0000-000000000000', '18417512-c9a2-4e6a-b594-971501b5c394', '{"action":"token_revoked","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-06 09:55:53.520464+00', ''),
	('00000000-0000-0000-0000-000000000000', '05cb4845-7a55-46f0-8a88-1eb4dd701dd2', '{"action":"user_updated_password","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 09:55:53.716348+00', ''),
	('00000000-0000-0000-0000-000000000000', '54568581-5407-40b1-ad86-8df793a2ab76', '{"action":"user_modified","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 09:55:53.717135+00', ''),
	('00000000-0000-0000-0000-000000000000', 'af1d0cfc-0934-4baf-be7a-6ba93684662e', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 09:56:02.441958+00', ''),
	('00000000-0000-0000-0000-000000000000', 'caa05c4b-c492-4228-ae49-c61b63d2014d', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account","traits":{"provider":"email"}}', '2025-08-06 09:56:10.740609+00', ''),
	('00000000-0000-0000-0000-000000000000', 'ebd78612-2d00-4897-8319-bf47bcf40a2f', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 09:56:16.051541+00', ''),
	('00000000-0000-0000-0000-000000000000', '5dc6fd2a-090b-41d5-867b-e85e449838ac', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 09:56:22.764877+00', ''),
	('00000000-0000-0000-0000-000000000000', 'b6f7b4a5-a7f7-48db-8376-68b6166be666', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 09:56:33.965091+00', ''),
	('00000000-0000-0000-0000-000000000000', '05694e53-3285-440d-8686-5a893702120e', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 09:58:32.188944+00', ''),
	('00000000-0000-0000-0000-000000000000', '424c292f-5887-4624-8039-0692e36ae989', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 09:58:57.401288+00', ''),
	('00000000-0000-0000-0000-000000000000', 'f73c8f10-a010-4446-a744-f0896818db0c', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 09:59:12.468716+00', ''),
	('00000000-0000-0000-0000-000000000000', 'cd76c913-f02b-4f31-991b-c015253fd0aa', '{"action":"user_updated_password","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 09:59:29.553186+00', ''),
	('00000000-0000-0000-0000-000000000000', 'f6c0d9f3-fe60-4318-b42b-a4eff87cf321', '{"action":"user_modified","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 09:59:29.553979+00', ''),
	('00000000-0000-0000-0000-000000000000', '995de67e-1d75-4bc3-8868-466f992f7fea', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 10:06:07.234566+00', ''),
	('00000000-0000-0000-0000-000000000000', 'e09c2454-a654-4669-b1fc-640ee4284874', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 10:06:18.299491+00', ''),
	('00000000-0000-0000-0000-000000000000', '618b60f7-17ba-445a-abf7-193fc8214afa', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 10:11:18.413543+00', ''),
	('00000000-0000-0000-0000-000000000000', '8a18cde4-0a24-4880-a241-d04f0d9bf0f2', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 10:11:27.506938+00', ''),
	('00000000-0000-0000-0000-000000000000', 'e4ccfc65-faa8-426f-8f81-5d7bf2b19e4c', '{"action":"user_updated_password","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 10:12:07.030737+00', ''),
	('00000000-0000-0000-0000-000000000000', 'eac35937-aa06-4f60-9d7e-afcfe014e004', '{"action":"user_modified","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 10:12:07.031374+00', ''),
	('00000000-0000-0000-0000-000000000000', 'e52b1a3e-aca1-40c9-bf40-abf12228e743', '{"action":"logout","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 10:14:17.581048+00', ''),
	('00000000-0000-0000-0000-000000000000', 'e836362f-de78-4b2d-8b49-b166b2bca6a9', '{"action":"user_recovery_requested","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 10:14:25.278607+00', ''),
	('00000000-0000-0000-0000-000000000000', '125240b7-735c-4fe5-a889-170390f15768', '{"action":"login","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"account"}', '2025-08-06 10:14:31.92277+00', ''),
	('00000000-0000-0000-0000-000000000000', '6c9e3535-c15f-48b0-a906-add8d87de39c', '{"action":"user_updated_password","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 10:14:43.33817+00', ''),
	('00000000-0000-0000-0000-000000000000', 'b588e449-83ab-4aef-958c-2ea20645c5c1', '{"action":"user_modified","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"user"}', '2025-08-06 10:14:43.338824+00', ''),
	('00000000-0000-0000-0000-000000000000', '95b71a74-ffba-4049-934c-380a39146007', '{"action":"token_refreshed","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-06 11:59:04.694513+00', ''),
	('00000000-0000-0000-0000-000000000000', 'e0792f52-1508-4ff2-8a6d-a5c514618475', '{"action":"token_revoked","actor_id":"e48d1555-e34e-4166-8dc4-60b2bb405a8b","actor_username":"munir@domain.com","actor_via_sso":false,"log_type":"token"}', '2025-08-06 11:59:04.695024+00', '');


--
-- Data for Name: flow_state; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."flow_state" ("id", "user_id", "auth_code", "code_challenge_method", "code_challenge", "provider_type", "provider_access_token", "provider_refresh_token", "created_at", "updated_at", "authentication_method", "auth_code_issued_at") VALUES
	('8a5c5232-11d7-4fc4-b842-3c69ef2b2ebb', 'e48d1555-e34e-4166-8dc4-60b2bb405a8b', '59595cef-5d4b-4e8c-9b99-77c066f19cfc', 's256', 'ERsALoCjGf4M3PEEikAglfErPeN8cL7QkVtjlw5l20s', 'magiclink', '', '', '2025-08-06 00:58:24.92544+00', '2025-08-06 00:59:29.210877+00', 'magiclink', '2025-08-06 00:59:29.21085+00');


--
-- Data for Name: users; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."users" ("instance_id", "id", "aud", "role", "email", "encrypted_password", "email_confirmed_at", "invited_at", "confirmation_token", "confirmation_sent_at", "recovery_token", "recovery_sent_at", "email_change_token_new", "email_change", "email_change_sent_at", "last_sign_in_at", "raw_app_meta_data", "raw_user_meta_data", "is_super_admin", "created_at", "updated_at", "phone", "phone_confirmed_at", "phone_change", "phone_change_token", "phone_change_sent_at", "email_change_token_current", "email_change_confirm_status", "banned_until", "reauthentication_token", "reauthentication_sent_at", "is_sso_user", "deleted_at", "is_anonymous") VALUES
	('00000000-0000-0000-0000-000000000000', 'c6724b0f-af3b-4158-9954-d51b7670e614', 'authenticated', 'authenticated', 'icecream@cooldomain.in', '$2a$10$k6ngWICzUb/uLjRwFoZb1O7K1UjJw47/iR4MGoTebiLWuqPCvEoWi', '2025-08-05 15:15:28.882649+00', NULL, '', NULL, '', NULL, '', '', NULL, NULL, '{"provider": "email", "providers": ["email"]}', '{"email_verified": true}', NULL, '2025-08-05 15:15:28.880182+00', '2025-08-05 15:15:28.882967+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, false),
	('00000000-0000-0000-0000-000000000000', 'e48d1555-e34e-4166-8dc4-60b2bb405a8b', 'authenticated', 'authenticated', 'munir@domain.com', '$2a$10$Zp2w8/EQmgWE03YtqJ67geezXbp0tD8l594O2Lrp.wOtPH1IEBCR6', '2025-08-05 15:14:30.838601+00', NULL, '', NULL, '', NULL, '', '', NULL, '2025-08-06 10:14:31.924504+00', '{"provider": "email", "providers": ["email"]}', '{"email_verified": true}', NULL, '2025-08-05 15:14:30.833307+00', '2025-08-06 11:59:04.696247+00', NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL, false, NULL, false);


--
-- Data for Name: identities; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."identities" ("provider_id", "user_id", "identity_data", "provider", "last_sign_in_at", "created_at", "updated_at", "id") VALUES
	('e48d1555-e34e-4166-8dc4-60b2bb405a8b', 'e48d1555-e34e-4166-8dc4-60b2bb405a8b', '{"sub": "e48d1555-e34e-4166-8dc4-60b2bb405a8b", "email": "munir@domain.com", "email_verified": false, "phone_verified": false}', 'email', '2025-08-05 15:14:30.835244+00', '2025-08-05 15:14:30.835273+00', '2025-08-05 15:14:30.835273+00', 'aa06ee62-00cc-4f8c-a80a-3fc97d938a2f'),
	('c6724b0f-af3b-4158-9954-d51b7670e614', 'c6724b0f-af3b-4158-9954-d51b7670e614', '{"sub": "c6724b0f-af3b-4158-9954-d51b7670e614", "email": "icecream@cooldomain.in", "email_verified": false, "phone_verified": false}', 'email', '2025-08-05 15:15:28.881226+00', '2025-08-05 15:15:28.881253+00', '2025-08-05 15:15:28.881253+00', '97060524-cf54-4807-b1f3-f9dc7c61addb');


--
-- Data for Name: instances; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: sessions; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."sessions" ("id", "user_id", "created_at", "updated_at", "factor_id", "aal", "not_after", "refreshed_at", "user_agent", "ip", "tag") VALUES
	('fd9f89b8-dd08-4dd0-acbb-56cae243b780', 'e48d1555-e34e-4166-8dc4-60b2bb405a8b', '2025-08-06 10:14:31.924543+00', '2025-08-06 11:59:04.696861+00', NULL, 'aal1', NULL, '2025-08-06 11:59:04.696813', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36', '172.20.0.1', NULL);


--
-- Data for Name: mfa_amr_claims; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."mfa_amr_claims" ("session_id", "created_at", "updated_at", "authentication_method", "id") VALUES
	('fd9f89b8-dd08-4dd0-acbb-56cae243b780', '2025-08-06 10:14:31.925866+00', '2025-08-06 10:14:31.925866+00', 'otp', 'd6461549-4827-4450-9de2-83c166c24c47');


--
-- Data for Name: mfa_factors; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: mfa_challenges; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: one_time_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: refresh_tokens; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--

INSERT INTO "auth"."refresh_tokens" ("instance_id", "id", "token", "user_id", "revoked", "created_at", "updated_at", "parent", "session_id") VALUES
	('00000000-0000-0000-0000-000000000000', 21, 'lpcmv7uxqfaa', 'e48d1555-e34e-4166-8dc4-60b2bb405a8b', true, '2025-08-06 10:14:31.925106+00', '2025-08-06 11:59:04.695509+00', NULL, 'fd9f89b8-dd08-4dd0-acbb-56cae243b780'),
	('00000000-0000-0000-0000-000000000000', 22, 'ibby4ofm3dt3', 'e48d1555-e34e-4166-8dc4-60b2bb405a8b', false, '2025-08-06 11:59:04.695738+00', '2025-08-06 11:59:04.695738+00', 'lpcmv7uxqfaa', 'fd9f89b8-dd08-4dd0-acbb-56cae243b780');


--
-- Data for Name: sso_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: saml_providers; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: saml_relay_states; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: sso_domains; Type: TABLE DATA; Schema: auth; Owner: supabase_auth_admin
--



--
-- Data for Name: service_users; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."service_users" ("id", "created_at", "full_name", "supabase_user") VALUES
	(2, '2025-08-06 13:14:58.586202+00', 'Munir Suri', 'e48d1555-e34e-4166-8dc4-60b2bb405a8b'),
	(1, '2025-08-06 13:14:27.405247+00', 'Ice Cream Singh', 'c6724b0f-af3b-4158-9954-d51b7670e614');


--
-- Data for Name: tenants; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."tenants" ("id", "created_at", "name", "domain") VALUES
	('packt', '2025-08-06 12:24:01.011196+00', 'Packt Publishing', 'packt.local'),
	('activenode', '2025-08-06 12:24:35.604106+00', 'activenode Education', 'activenode.learn'),
	('oddmonkey', '2025-08-06 12:25:12.84274+00', 'OddMonkey Inc.', 'oddmonkey.inc');


--
-- Data for Name: tenant_permissions; Type: TABLE DATA; Schema: public; Owner: postgres
--

INSERT INTO "public"."tenant_permissions" ("id", "created_at", "service_user", "tenant") VALUES
	(1, '2025-08-06 13:46:51.918024+00', 1, 'packt'),
	(2, '2025-08-06 13:47:13.754822+00', 1, 'oddmonkey');


--
-- Data for Name: buckets; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: buckets_analytics; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: iceberg_namespaces; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: iceberg_tables; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: objects; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: prefixes; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: s3_multipart_uploads; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: s3_multipart_uploads_parts; Type: TABLE DATA; Schema: storage; Owner: supabase_storage_admin
--



--
-- Data for Name: hooks; Type: TABLE DATA; Schema: supabase_functions; Owner: supabase_functions_admin
--



--
-- Name: refresh_tokens_id_seq; Type: SEQUENCE SET; Schema: auth; Owner: supabase_auth_admin
--

SELECT pg_catalog.setval('"auth"."refresh_tokens_id_seq"', 22, true);


--
-- Name: service_users_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('"public"."service_users_id_seq"', 2, true);


--
-- Name: tenant_permissions_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('"public"."tenant_permissions_id_seq"', 2, true);


--
-- Name: hooks_id_seq; Type: SEQUENCE SET; Schema: supabase_functions; Owner: supabase_functions_admin
--

SELECT pg_catalog.setval('"supabase_functions"."hooks_id_seq"', 1, false);


--
-- PostgreSQL database dump complete
--

RESET ALL;
