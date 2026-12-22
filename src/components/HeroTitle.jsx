import { siteConfig } from '../data/siteConfig';

// Keep the whole words shaped and selectable. Illumination stays on the
// hovered word, so no font reflow or pointer tracking is needed here.
export function HeroTitle() {
    function line(text) {
        const [first, second] = text.split(' ');
        return <span className="title-line"><span className="title-word">{first}</span>{' '}<span className="title-word">{second}</span></span>;
    }
    return <h1>{line(siteConfig.hero.titleLine1)}{' '}{line(siteConfig.hero.titleLine2.replace("'", '’'))}</h1>;
}
