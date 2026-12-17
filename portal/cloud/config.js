// Enable only on the private pilot origin. Never point the existing classroom at staging.
const pilot = 'https://northfront-aula-piloto.espacio-de-t-1962.chatgpt.site';
export const config = location.origin===pilot ? {
  url:'https://tgszfwpcxhhvqcxyksqg.supabase.co',
  publishableKey:'sb_publishable_tyxKpfnj_Lw_NvbSv6UEfw_XgVcttS9'
} : null;
