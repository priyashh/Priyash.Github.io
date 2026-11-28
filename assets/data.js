(function(){
const KEY="priyashPortfolioDataV1";
const blank={projects:[],entries:[]};
function read(){try{const raw=localStorage.getItem(KEY);if(!raw)return structuredClone(blank);const x=JSON.parse(raw);return {projects:Array.isArray(x.projects)?x.projects:[],entries:Array.isArray(x.entries)?x.entries:[]}}catch(e){return structuredClone(blank)}}
function write(state){localStorage.setItem(KEY,JSON.stringify(state));window.PORTFOLIO_STATE=state;window.PORTFOLIO_PROJECTS=state.projects;window.PORTFOLIO_JOURNAL_ENTRIES=state.entries;return state}
window.getPortfolioState=read;
window.savePortfolioState=write;
const state=read();window.PORTFOLIO_STATE=state;window.PORTFOLIO_PROJECTS=state.projects;window.PORTFOLIO_JOURNAL_ENTRIES=state.entries;
})();