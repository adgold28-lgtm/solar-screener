import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import { AUTHOR, EXPERTMATCH_URL } from '../seo/site'

// About the person who built Solar Screener, their other project, and where
// else to find them. The bio states only what the author has told us; add
// employers, dates or credentials only when they supply them.
export default function About() {
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gray-100 mb-2">About {AUTHOR.name}</h1>
      <p className="text-gray-500 mb-10">Builder of Solar Screener. Founder of ExpertMatch.</p>

      <div className="space-y-6">
        <section className="card p-6">
          <h2 className="text-sm font-semibold text-gray-100 mb-3">Bio</h2>
          <div className="space-y-3 text-sm text-gray-400 leading-relaxed">
            <p>
              {AUTHOR.name} built{' '}
              <Link to="/" className="text-solar-400 hover:underline">Solar Screener</Link>{' '}
              to answer one question quickly: is a ground-mount solar project worth pursuing on
              this piece of land? Developers get a 25-year project model, and landowners get an
              estimate of what a solar lease could pay.
            </p>
            <p>
              His work is in applied AI. He is the founder of ExpertMatch, an expert network
              where an AI agent sources the expert, runs the outreach and schedules the call for
              private equity, consulting and law firm teams.
            </p>
            <p>
              Asher has consulting experience and a standing interest in agricultural business
              and strategy. Solar Screener sits where those meet: what land is worth, what
              energy on it could earn, and how to make the decision with real numbers.
            </p>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-sm font-semibold text-gray-100 mb-3">Projects</h2>
          <div className="space-y-5 text-sm text-gray-400 leading-relaxed">
            <div>
              <h3 className="font-semibold text-gray-200 mb-1">
                <Link to="/" className="hover:text-solar-400 transition-colors">Solar Screener</Link>
              </h3>
              <p>
                A free tool for screening ground-mount solar sites. The developer model covers
                IRR, NPV, LCOE, DSCR, the ITC and MACRS depreciation over a 25-year cashflow,
                with a sensitivity table. The landowner path estimates lease income and grid
                proximity for a property. Production figures come from NREL PVWatts v8 and
                utility rates from the NREL Utility Rate Database, both pulled for the specific
                location.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-200 mb-1">
                <a
                  href={EXPERTMATCH_URL}
                  target="_blank"
                  rel="noopener"
                  className="inline-flex items-center gap-1.5 hover:text-solar-400 transition-colors"
                >
                  ExpertMatch <ExternalLink size={12} />
                </a>
              </h3>
              <p>
                An expert network for private equity firms, family offices, consulting firms and
                law firms. A client submits a research brief, and the platform finds the right
                practitioners, reaches out on the client&apos;s behalf, books the call and bills
                it by the minute.
              </p>
            </div>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="text-sm font-semibold text-gray-100 mb-3">Links</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={AUTHOR.website}
                target="_blank"
                rel="me noopener"
                className="inline-flex items-center gap-1.5 text-solar-400 hover:underline"
              >
                asherdeangoldstein.com <ExternalLink size={12} />
              </a>
              <span className="text-gray-500"> (personal site)</span>
            </li>
            {AUTHOR.links.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-solar-400 hover:underline"
                >
                  {AUTHOR.name} on {label} <ExternalLink size={12} />
                </a>
              </li>
            ))}
            <li>
              <a
                href={EXPERTMATCH_URL}
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-1.5 text-solar-400 hover:underline"
              >
                ExpertMatch <ExternalLink size={12} />
              </a>
            </li>
            <li>
              <Link to="/" className="text-solar-400 hover:underline">Solar Screener home</Link>
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}
