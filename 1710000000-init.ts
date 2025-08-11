import { MigrationInterface, QueryRunner } from "typeorm";

export class init1710000000000 implements MigrationInterface {
  name = 'init1710000000000'

  public async up(q: QueryRunner): Promise<void> {
    await q.query(`create type item_status as enum ('draft','matching','accepted','assigned','done','settled','canceled')`);

    await q.query(`create extension if not exists citext`);

    await q.query(`create table users (
      id bigserial primary key,
      email citext unique not null,
      password_hash text not null,
      role varchar(10) not null default 'client',
      name varchar(80) not null,
      is_active boolean not null default true
    )`);

    await q.query(`create table companies (
      id bigserial primary key,
      name varchar(120) not null,
      type varchar(10) not null default 'client'
    )`);

    await q.query(`create table sites (
      id bigserial primary key,
      company_id bigint references companies(id) on delete cascade,
      name varchar(120) not null,
      address text
    )`);

    await q.query(`create table equipments (
      id bigserial primary key,
      name varchar(120) not null,
      unit_price_base int not null default 0,
      unit_price_min int not null default 0,
      custom_allowed boolean not null default false,
      is_active boolean not null default true
    )`);

    await q.query(`create table request_headers (
      id bigserial primary key,
      company_id bigint references companies(id) on delete restrict,
      site_id bigint references sites(id) on delete restrict,
      scheduled_at timestamptz not null
    )`);

    await q.query(`create table request_items (
      id bigserial primary key,
      header_id bigint references request_headers(id) on delete cascade,
      equipment_id bigint references equipments(id) on delete restrict,
      equip_name varchar(120) not null,
      qty int not null,
      unit_price int not null,
      total_price int not null,
      status varchar(12) not null default 'matching'
    )`);

    await q.query(`create table item_events (
      id bigserial primary key,
      item_id bigint references request_items(id) on delete cascade,
      from_status varchar(12),
      to_status varchar(12) not null,
      payload jsonb,
      created_at timestamptz not null default now()
    )`);
  }

  public async down(q: QueryRunner): Promise<void> {
    await q.query(`drop table if exists item_events`);
    await q.query(`drop table if exists request_items`);
    await q.query(`drop table if exists request_headers`);
    await q.query(`drop table if exists equipments`);
    await q.query(`drop table if exists sites`);
    await q.query(`drop table if exists companies`);
    await q.query(`drop table if exists users`);
    await q.query(`drop type if exists item_status`);
  }
}
