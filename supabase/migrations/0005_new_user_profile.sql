-- Gives every new account its profile row, in the same operation that creates
-- the account, so there can never be an account without a profile.

create function public.handle_new_user()
returns trigger
language plpgsql
-- Runs with the owner's rights: the login service itself may not write to profiles.
security definer
-- Every name below must be written in full, so nobody can slip in a look-alike table.
set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, left(nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''), 80));
  return new;
end;
$$;

-- Only the trigger below may run it.
revoke execute on function public.handle_new_user() from public, anon, authenticated;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
