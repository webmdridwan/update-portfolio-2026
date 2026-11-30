import LetterGlitch from '@/components/LetterGlitch'
import Hero from '@/src/components/Hero'


export default function Page() {
  return (
    <div>
        <section className="relative  overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <LetterGlitch
          speed={1}
          smooth={true}
          interactive={true}
          lightMode={true}
          centerFade={0.8}
          edgeFade={0.1}
          baseOpacity={0.16}
        />
      </div>

 <Hero />
     
    </section>

    </div>
  )
}
