import CarsDescription from "@/components/CarsDescription";

export default function Perspective() {
  const sections = [
    { imageSrc: "/left.svg", reverse: false },
    { imageSrc: "/car-service.svg", reverse: true },
  ];

  return (
    <>
      {sections.map((section, index) => (
        <CarsDescription
          key={index}
          title="Sed ut perspiciatis unde omnis"
          description1="Nemo enim ipsam voluptatem quia voluptas sit matur aut odit aut fugit, sed quia consequuntur"
          description2="Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem. qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem."
          button={false}
          imageSrc={section.imageSrc}
          imageAlt="Car"
          reverse={section.reverse}
        />
      ))}
    </>
  );
}
