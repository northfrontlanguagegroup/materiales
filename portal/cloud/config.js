// Limit live enrollment to the official Pages classroom. The standalone
// private pilot retains its existing invitation and PKCE flows.
const pilot = 'https://northfront-aula-piloto.espacio-de-t-1962.chatgpt.site';
const live=location.origin==='https://northfrontlanguagegroup.github.io' &&
  /^\/materiales\/(?:index\.html)?$/.test(location.pathname);
export const config = (live || location.origin===pilot) ? {
  live,
  url:'https://tgszfwpcxhhvqcxyksqg.supabase.co',
  publishableKey:'sb_publishable_tyxKpfnj_Lw_NvbSv6UEfw_XgVcttS9'
} : null;
