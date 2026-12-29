insert into public.perfiles (user_id, rol)
  select id, 'admin' from auth.users where lower(email) = 'gabrielisraelkarrasco@hotmail.com'
  on conflict (user_id) do update set rol = 'admin';

-- Debe aparecer el correo con rol admin
select u.email, p.rol from public.perfiles p join auth.users u on u.id = p.user_id;
