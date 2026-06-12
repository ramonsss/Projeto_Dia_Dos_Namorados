import { motion } from 'framer-motion';
import { Terminal, Code, Circle, Square, Triangle } from 'lucide-react';
import { content } from '../data/content';

export default function CodeOfLove() {
  const codeString = `
import { Love, Commitment, Future } from '@heart/core';

const us = new Love({
  partners: ['Ramon', '${content.girlfriendName}'],
  startDate: new Date('${content.startDate}'),
  status: 'In Love',
  nickname: '${content.codeOfLove.nickname}'
});

async function buildFuture() {
  while (us.isTogether()) {
    await us.share('dreams');
    await us.overcome('challenges');
    us.happiness++;
    
${content.codeOfLove.features.map(f => `    us.addFeature('${f}');`).join('\n')}
  }
}

export default us;
`.trim();

  return (
    <section id="section-code" className="py-24 px-4 bg-slate-900 text-slate-300">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <Terminal className="w-12 h-12 mx-auto text-rose-500 mb-4" />
          <h2 className="text-4xl font-serif text-white mb-4">Código do Amor</h2>
          <p className="text-slate-400">Nossa história escrita em linhas de código.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-xl overflow-hidden border border-slate-800 bg-[#0d1117] shadow-2xl"
        >
          {/* Header IDE */}
          <div className="bg-[#161b22] px-4 py-3 flex items-center border-b border-slate-800">
            <div className="flex space-x-2 mr-4">
              <div className="w-3 h-3 rounded-full bg-rose-500" />
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="flex items-center text-xs text-slate-500 font-mono">
              <Code size={14} className="mr-2" />
              love.ts
            </div>
          </div>

          {/* IDE Content */}
          <div className="p-6 md:p-8 font-mono text-sm md:text-base leading-relaxed overflow-x-auto code-editor-scrollbar">
            <pre>
              <code dangerouslySetInnerHTML={{ 
                __html: codeString
                  .replace(/import/g, '<span class="text-rose-400">import</span>')
                  .replace(/from/g, '<span class="text-rose-400">from</span>')
                  .replace(/const|new|async|function|while|export|default/g, '<span class="text-purple-400">$&</span>')
                  .replace(/'.*?'/g, '<span class="text-green-300">$&</span>')
                  .replace(/(\w+)(?=\()/g, '<span class="text-blue-400">$&</span>')
              }} />
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
