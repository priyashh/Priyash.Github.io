(function(){
const KEY="priyashPortfolioDataV1";
const published=window.PUBLISHED_PORTFOLIO_DATA||{projects:[],entries:[]};
function read(){let local={projects:[],entries:[]};try{const raw=localStorage.getItem(KEY);if(raw)local=JSON.parse(raw)}catch(e){}const merge=(base,extra,key)=>{const m=new Map((base||[]).map(x=>[x[key],x]));(extra||[]).forEach(x=>m.set(x[key],{...(m.get(x[key])||{}),...x}));return [...m.values()]};return {projects:merge(published.projects,local.projects,"id"),entries:merge(published.entries,local.entries,"id")}}
function write(state){localStorage.setItem(KEY,JSON.stringify(state));window.PORTFOLIO_STATE=state;window.PORTFOLIO_PROJECTS=state.projects;window.PORTFOLIO_JOURNAL_ENTRIES=state.entries;return state}
window.getPortfolioState=read;window.savePortfolioState=write;
const state=read();window.PORTFOLIO_STATE=state;window.PORTFOLIO_PROJECTS=state.projects;window.PORTFOLIO_JOURNAL_ENTRIES=state.entries;
})();