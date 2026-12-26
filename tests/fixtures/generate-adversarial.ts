// Regenerates tests/fixtures/adversarial/*. Run: npx tsx is not required;
// `node --experimental-strip-types tests/fixtures/generate-adversarial.ts`
import { writeFileSync } from 'node:fs';
import { CONTENT_XML, elpx, zip } from '../support/zip.ts';

const dir = new URL('./adversarial/', import.meta.url);
const write = (name: string, data: Buffer) => writeFileSync(new URL(name, dir), data);

write('duplicate-entries.elpx', elpx([{ name: 'INDEX.HTML', data: 'shadow' }]));
const metadata = (xml: string) =>
    zip([{ name: 'content.xml', data: CONTENT_XML.replace('<odeProperties>', `${xml}<odeProperties>`) }]);
write('many-names.elpx', metadata('<a/>'.repeat(2_500)));
write('long-metadata.elpx', metadata(' '.repeat(8 * 1024 * 1024)));
write(
    'xxe.elpx',
    zip([
        {
            name: 'content.xml',
            data: CONTENT_XML.replace(
                '<!DOCTYPE ode SYSTEM "content.dtd">',
                '<!DOCTYPE ode [<!ENTITY xxe SYSTEM "file:///etc/passwd">]>',
            ).replace('Adversarial fixture', '&xxe;'),
        },
        { name: 'index.html', data: '<html></html>' },
    ]),
);
