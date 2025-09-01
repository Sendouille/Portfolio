function Hero() {
  return (
    <header className="css-5knerd css-eortht" data-name="Hero">
      <div className="css-dwrztx css-j9f0op">
        <div className="css-4f5nwp css-7js8wp css-eortht">
          <div className="bg-clip-text css-5dba7r css-e3wplg css-s01tup css-tuy4dn" style={{ WebkitTextFillColor: "transparent" }}>
            <h1 className="css-8zr56v css-9ao9vl">Mon travail</h1>
          </div>
        </div>
      </div>
    </header>
  );
}

function Container() {
  return (
    <main className="css-7js8wp css-eorwlr css-xewldg" data-name="Container" tabIndex="-1">
      <Hero />
    </main>
  );
}

function Text() {
  return (
    <div className="css-7js8wp css-q4uqk4 css-v27th6" data-name="Text">
      <div className="css-qw3dpd css-qzjrb css-vkpzlc">
        <p className="css-8zr56v css-evuzek">Interface - Netflix NavBar</p>
      </div>
      <div className="css-4vyowk css-m9x444 css-vkpzlc">
        <p className="css-8zr56v css-z91rnx">UX UI</p>
      </div>
    </div>
  );
}

function Card1() {
  return (
    <div className="css-5dba7r css-7js8wp css-ff3ztb" data-name="Card 1">
      <div className="css-1oxkje css-pxme2d css-v27th6" data-name="Image" />
      <Text />
    </div>
  );
}

function Text1() {
  return (
    <div className="css-7js8wp css-q4uqk4 css-v27th6" data-name="Text">
      <div className="css-qw3dpd css-qzjrb css-vkpzlc">
        <p className="css-8zr56v css-evuzek">Kaon Studio</p>
      </div>
      <div className="css-4vyowk css-m9x444 css-vkpzlc">
        <p className="css-8zr56v css-z91rnx">Landing page</p>
      </div>
    </div>
  );
}

function Card3() {
  return (
    <div className="css-5dba7r css-7js8wp css-ff3ztb" data-name="Card 3">
      <div className="css-1oxkje css-59jrpt css-v27th6" data-name="Image" />
      <Text1 />
    </div>
  );
}

function FeatureCards() {
  return (
    <section className="css-5knerd css-v27th6" data-name="Feature cards">
      <div className="css-688vqn css-j9f0op">
        <div className="css-7js8wp css-kpw3bm css-v27th6">
          <Card1 />
          <Card3 />
        </div>
      </div>
    </section>
  );
}

function Text2() {
  return (
    <div className="css-7js8wp css-q4uqk4 css-v27th6" data-name="Text">
      <div className="css-qw3dpd css-qzjrb css-vkpzlc">
        <p className="css-8zr56v css-evuzek">Montura</p>
      </div>
      <div className="css-4vyowk css-m9x444 css-vkpzlc">
        <p className="css-8zr56v css-z91rnx">E-commerce</p>
      </div>
    </div>
  );
}

function Card2() {
  return (
    <div className="css-5dba7r css-7js8wp css-ff3ztb" data-name="Card 2">
      <div className="css-1oxkje css-nh9lzo css-v27th6" data-name="Image" />
      <Text2 />
    </div>
  );
}

function Text3() {
  return (
    <div className="css-7js8wp css-q4uqk4 css-v27th6" data-name="Text">
      <div className="css-qw3dpd css-qzjrb css-vkpzlc">
        <p className="css-8zr56v css-evuzek">Elevate</p>
      </div>
      <div className="css-4vyowk css-m9x444 css-vkpzlc">
        <p className="css-8zr56v css-z91rnx">UX UI</p>
      </div>
    </div>
  );
}

function Card4() {
  return (
    <div className="css-5dba7r css-7js8wp css-ff3ztb" data-name="Card 1">
      <div className="css-1oxkje css-9s62bp css-v27th6" data-name="Image" />
      <Text3 />
    </div>
  );
}

function FeatureCards1() {
  return (
    <section className="css-5knerd css-v27th6" data-name="Feature cards">
      <div className="css-688vqn css-j9f0op">
        <div className="css-7js8wp css-kpw3bm css-v27th6">
          <Card2 />
          <Card4 />
        </div>
      </div>
    </section>
  );
}

function Text4() {
  return (
    <div className="css-7js8wp css-q4uqk4 css-v27th6" data-name="Text">
      <div className="css-qw3dpd css-qzjrb css-vkpzlc">
        <p className="css-8zr56v css-evuzek">Memoir</p>
      </div>
      <div className="css-4vyowk css-m9x444 css-vkpzlc">
        <p className="css-8zr56v css-z91rnx">UX UI</p>
      </div>
    </div>
  );
}

function Card5() {
  return (
    <div className="css-5dba7r css-kirot1" data-name="Card 3">
      <div className="css-d5ghsn css-j9f0op">
        <div className="css-2860yf css-7js8wp css-v27th6">
          <div className="css-1oxkje css-9vaoji css-v27th6" data-name="Image" />
          <Text4 />
        </div>
      </div>
    </div>
  );
}

function FeatureCards2() {
  return (
    <section className="css-5knerd css-v27th6" data-name="Feature cards">
      <div className="css-688vqn css-j9f0op">
        <div className="css-1zwrce css-7js8wp css-v27th6">
          <Card5 />
        </div>
      </div>
    </section>
  );
}

export default function Frame159() {
  return (
    <div className="css-9p0mdx css-dyfo7k css-j9f0op">
      <Container />
      <FeatureCards />
      <FeatureCards1 />
      <FeatureCards2 />
    </div>
  );
}