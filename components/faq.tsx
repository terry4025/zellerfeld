'use client'

import * as Accordion from '@radix-ui/react-accordion'
import { ChevronDown } from 'lucide-react'
import type { FaqDto } from '@/lib/server/types'

type FAQProps = {
  faqs: FaqDto[]
}

export function FAQ({ faqs }: FAQProps) {
  if (!faqs.length) {
    return (
      <section className="py-32 px-6 max-w-[1600px] mx-auto bg-[#E6E6E6]">
        <h2 className="text-4xl md:text-5xl font-medium tracking-tight mb-6">
          Frequently Asked Questions
        </h2>
        <p className="text-gray-600">FAQ content will appear once it is available.</p>
      </section>
    )
  }

  return (
    <section id="faq" className="py-32 px-6 max-w-[1600px] mx-auto bg-[#E6E6E6] scroll-mt-40">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4">
          <h2 className="text-4xl md:text-5xl font-medium tracking-tight sticky top-32">
            Frequently<br />Asked<br />Questions
          </h2>
        </div>
        
        <div className="lg:col-span-8">
          <Accordion.Root type="single" collapsible className="w-full" defaultValue={faqs[0]?.id}>
            {faqs.map((faq) => (
              <Accordion.Item 
                key={faq.id} 
                value={faq.id}
                className="border-b border-gray-300 last:border-0"
              >
                <Accordion.Header className="flex">
                  <Accordion.Trigger className="flex flex-1 items-center justify-between py-6 text-lg font-medium transition-all hover:text-gray-600 [&[data-state=open]>svg]:rotate-180 text-left">
                    {faq.question}
                    <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-200" />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                  <div className="pb-6 text-gray-600 leading-relaxed text-base">
                    {faq.answer}
                  </div>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </div>
      </div>
    </section>
  )
}
