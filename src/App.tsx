import { recipes, getRecipeBySlug } from './data/recipes';
import { Breadcrumb, RecipeCard, RecipeCodeBlock, RecipeDescription, RecipeHeader, RecipeNavigation, RecipeParameters, RecipePreview, RecipeSteps, RecipeTips, RelatedRecipes } from './components/RecipeComponents';

function HomePage() {
  return <main className="min-h-screen bg-[#f7f7f5] text-zinc-950"><section className="mx-auto max-w-6xl px-6 py-8"><nav className="flex items-center justify-between"><div className="font-semibold tracking-tight">AE Motion Recipe</div><a href="#recipes" className="text-sm text-zinc-500 hover:text-zinc-950">Library</a></nav><div className="py-24"><p className="mb-5 text-sm font-medium text-zinc-500">After Effects Expression Recipe Library</p><h1 className="max-w-4xl text-6xl font-semibold tracking-[-0.05em] md:text-8xl">Production-ready motion recipes.</h1><p className="mt-8 max-w-2xl text-xl leading-8 text-zinc-600">A premium documentation-first library of reusable After Effects expressions for clean interface, product, and editorial motion.</p><a href={`/recipes/${recipes[0].slug}`} className="mt-10 inline-flex items-center rounded-2xl bg-zinc-950 px-6 py-4 text-sm font-semibold text-white">Open Float <span className="ml-2">→</span></a></div><div id="recipes" className="grid gap-4 md:grid-cols-3">{recipes.slice(0, 3).map(recipe => <RecipeCard key={recipe.id} recipe={recipe} />)}</div></section></main>;
}

function RecipePage({ slug }: { slug: string }) {
  const recipe = getRecipeBySlug(slug) ?? recipes[0];
  return <main className="min-h-screen bg-[#f7f7f5] text-zinc-950"><div className="mx-auto max-w-6xl px-6 py-8"><div className="mb-10 flex items-center justify-between"><a href="/" className="font-semibold tracking-tight">AE Motion Recipe</a><a href="/" className="text-sm text-zinc-500 hover:text-zinc-950">All recipes</a></div><div className="space-y-10"><Breadcrumb recipe={recipe}/><RecipeHeader recipe={recipe}/><RecipePreview {...recipe.preview}/><RecipeCodeBlock recipe={recipe}/><RecipeDescription recipe={recipe}/><RecipeParameters recipe={recipe}/><RecipeSteps recipe={recipe}/><RecipeTips recipe={recipe}/><RelatedRecipes recipe={recipe}/><RecipeNavigation recipe={recipe}/></div></div></main>;
}

export default function App() {
  const path = window.location.pathname;
  const match = path.match(/^\/recipes\/([^/]+)/);
  return match ? <RecipePage slug={match[1]} /> : <HomePage />;
}
