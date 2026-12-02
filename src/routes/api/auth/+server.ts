import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { env } from '$env/dynamic/private';

export const POST: RequestHandler = async ({ request, cookies }) => {
  const data = await request.json();
  
  if (!data.username || !data.password) {
    return json(
      { error: 'Username und password sind nicht angegeben' }, 
      { status: 400 }
    );
  }

  if (!(login(data.username, data.password))) {
    return json(
      { error: 'Username oder password ist falsch' }, 
      { status: 401 }
    );
  }
  
  cookies.set('session', 'authenticated', {
    path: '/',
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 60 * 60 * 8
  });
  return json({ message: "Login successful" }, { status: 200 });
};

const login = (username: string, password: string): boolean => {
  if (username === env.USERNAME && password === env.PASSWORD) {
    return true;
  }
  return false;
};