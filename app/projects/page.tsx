export default function page() {
  return (
    <div className="min-h-screen min-w-full bg-background">
      <section className="py-8 lg:py-8 border-b border-border/40">
        <div className="container mx-auto px-4 border-y border-black dark:border-white">
          <h1 className="mx-auto text-center text-5xl lg:text-[6rem] font-black text-foreground leading-tight tracking-widest">
            THE BLOG
          </h1>
        </div>
      </section>

      {/* Posts Content */}
      <section className="pt-16 lg:pt-24">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            {/* <PostsContent /> */}
          </div>
        </div>
      </section>
    </div>
  );
}