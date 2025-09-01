function Text() {
  return (
    <div className="css-7js8wp css-io7f75 css-v27th6" data-name="Text">
      <div className="bg-clip-text css-m0v1dv css-tuy4dn css-v27th6 css-vkpzlc" style={{ WebkitTextFillColor: "transparent" }}>
        <p className="css-8zr56v css-sas35j">À propos de moi</p>
      </div>
      <div className="css-9ur5gi css-v27th6 css-v9jq41 css-vkpzlc">
        <p className="css-8zr56v css-x78r3n">Je suis passionné par la création de sites alliant esthétique et performance. Mon objectif ? Vous aider à développer un site qui vend, qui vit et qui vous ressemble. Diplômé en e-commerce, je mets mon expertise à votre service pour transformer vos idées en projets concrets et performants.</p>
      </div>
    </div>
  );
}

function Body() {
  return (
    <div className="css-5dba7r css-hv01ud" data-name="Body">
      <div className="css-j9f0op css-w05399">
        <div className="css-7js8wp css-hntx9v css-v27th6">
          <Text />
        </div>
      </div>
    </div>
  );
}

function Card() {
  return (
    <div className="css-3pzba8 css-53rhnt css-v27th6" data-name="Card">
      <div className="css-8ul899 css-gxdil1 css-ytul89">
        <div className="css-foc9p7 css-paq0kv css-s3dauk">
          <div className="css-sevin5">
            <div className="css-10kxpe css-jmq573 css-tw39ru" data-name="Image" />
          </div>
          <Body />
        </div>
      </div>
      <div aria-hidden="true" className="css-45sh80 css-ggwoeh css-m72hnv" />
    </div>
  );
}

export default function Frame161() {
  return (
    <div className="css-j9f0op css-ll733z">
      <div className="css-d5ghsn css-j9f0op">
        <div className="css-j9f0op css-ky04bk css-paq0kv">
          <div className="css-bhht40 css-g91uab">
            <div className="css-2yjztp css-ayg824 css-rycffw">
              <Card />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}