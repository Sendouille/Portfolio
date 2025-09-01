function Text() {
  return (
    <div className="css-7js8wp css-barkti css-v27th6" data-name="Text">
      <div className="bg-clip-text css-3zlg1a css-tuy4dn css-v27th6 css-vkpzlc" style={{ WebkitTextFillColor: "transparent" }}>
        <h2 className="css-8zr56v css-9ao9vl">Des Templates?</h2>
      </div>
      <div className="css-1cppn8 css-2uvqi4 css-v27th6 css-vkpzlc">
        <p className="css-8zr56v css-i8wmi">Mes templates allient originalité, esthétique et stratégie. Chaque template est conçu pour capter l’attention, mettre en valeur votre contenu et maximiser vos conversions. Passez à la vitesse supérieure avec un site qui attire et transforme vos visiteurs en clients.</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="css-i5hwm4 css-ig0k20 css-pafjwb" data-name="Button">
      <div className="css-8ra8ls css-vi7iio css-vkpzlc">
        <p className="css-8zr56v css-z91rnx">Voir</p>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="css-7js8wp css-96e8c3 css-w9y3m0" data-name="Content">
      <Text />
      <Button />
    </div>
  );
}

function Image() {
  return (
    <div className="css-5dba7r css-5idyl2 css-7js8wp" data-name="Image">
      <div className="css-g11g6u css-rcp0xa css-zhkxxi" data-name="Image" />
    </div>
  );
}

function Feature1() {
  return (
    <div className="css-3pzba8 css-g9izo3 css-j2x6mt" data-name="Feature 1">
      <div className="css-688vqn css-j9f0op">
        <div className="css-7js8wp css-dyon0a css-emh8lu">
          <Content />
          <Image />
        </div>
      </div>
    </div>
  );
}

export default function Frame172() {
  return (
    <div className="css-j9f0op css-ll733z">
      <div className="css-j9f0op css-rt1aze">
        <div className="css-7owme6 css-j9f0op css-paq0kv">
          <Feature1 />
        </div>
      </div>
    </div>
  );
}