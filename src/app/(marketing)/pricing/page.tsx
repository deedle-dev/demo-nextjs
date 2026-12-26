export async function getStaticProps() {
  return { props: { plans: ["Free", "Pro"] } };
}

export default function Pricing({ plans }: { plans: string[] }) {
  return <main>{plans.join(", ")}</main>;
}
