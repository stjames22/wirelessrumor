import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Why AI Agents Still Struggle to Work Together | WirelessRumor',
  description: 'A field note on the hidden coordination costs of Claude, Codex and other AI development tools—and why token usage can grow when agents lack shared context.',
  alternates: { canonical: 'https://wirelessrumor.com/field-notes/ai-agent-silos' },
};

export default function AgentSilos() {
  return <main style={{maxWidth:820,margin:'0 auto',padding:'48px 24px',fontFamily:'system-ui,sans-serif',lineHeight:1.7}}>
    <p><a href="/">← WirelessRumor</a> / FIELD NOTES / DECEMBER 23, 2026</p>
    <h1>AI agents can write code. Why is getting them to work together still so hard?</h1>
    <p><strong>Field observation, not a controlled benchmark.</strong> Claude, Codex and other AI tools can be useful individually. The harder problem is getting each one to know what the others have already done, which repository contains the right source, and what actually shipped.</p>
    <p>In one recent private software-pilot workflow, a GitHub instruction successfully triggered an AI development job. The job completed—but reported that it could not locate the interface code it needed. No change was deployed. The notification system worked; the task itself did not. That distinction matters.</p>
    <h2>The invisible teammate problem</h2>
    <p>Agents do not automatically share memory, files, credentials, permissions, or execution state. One agent may have the correct context while another starts in the wrong branch. A handoff message can be delivered perfectly and still lead nowhere. Without a common task record, explicit ownership and verifiable results, the operator becomes the integration layer.</p>
    <h2>And what about the tokens?</h2>
    <p>Repeatedly rediscovering the same project, reading long histories, re-explaining requirements and retrying failed handoffs can consume substantial model tokens. A tool that appears productive can be expensive if much of its context window is spent reconstructing what another tool already learned. Claims that a particular product—sometimes called “Skydive” in informal discussion—uses “way too many tokens” need actual usage logs and comparable tasks before they can be treated as a measured finding.</p>
    <h2>What a real integration needs</h2>
    <p>Give every task one durable ID, a canonical source repository and branch, explicit agent permissions, an expected deliverable, and a place to report the commit, deployment, tests and blockers. Treat a successful automation run as evidence that a workflow ran—not that the requested outcome happened. Record token use per completed outcome, not just per model call.</p>
    <p><strong>The open question:</strong> Will multi-agent systems become genuinely collaborative, or will humans continue paying the coordination tax—in time, retries and tokens?</p>
    <p><em>Editorial note: This is an account of a development-workflow experience and a general engineering analysis, not an independent benchmark or a verified claim about any vendor's token efficiency.</em></p>
  </main>;
}
