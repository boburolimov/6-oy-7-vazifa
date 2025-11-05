import styled from "styled-components";

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, 307px);
  gap: 0;
  justify-content: center;

  @media screen and (max-width: 330px) {
    grid-template-columns: 1fr;
    justify-items: center;
  }
`;

const Card = styled.div`
  width: 307px;
  height: 500px;
  background-color: orange;  
  border-radius: 8px;

  img {
    margin-left: 48px;
    margin-top: 48px;
  }

  h1 {
    font-family: "Lexend Deca", sans-serif;
    color: #f2f2f2;
    line-height: 100%;
    letter-spacing: 0;
    margin-bottom: 35px;
    font-weight: 700;
    font-size: 40px;
    margin-left: 48px;
  }

  p {
    font-weight: 400;
    font-size: 15px;
    line-height: 2;
    letter-spacing: 0;
    margin-left: 48px;
    color: #ffffff;
    font-family: "Manrope", sans-serif;
    margin-bottom: 83px;
  }

  a {
    font-weight: 400;
    font-size: 15px;
    letter-spacing: 0;
    margin-left: 48px;
    padding: 11px 30px;
    width: 146px;
    height: 48px;
    border: 2px solid #fff;
    border-radius: 25px;
    color: #fff;
    text-decoration: none;
    font-family: "Manrope", sans-serif;
    &:hover {
      color: #fff;
      background-color: #000;
      border: #000;
    }
  }

  @media screen and (max-width: 330px) {
    width: 28%;
    max-width: none;
  }
`;

const Card1 = styled.div`
  background-color: #006971;

    img {
    margin-left: 48px;
    margin-top: 48px;
  }

  h1 {
    font-family: "Lexend Deca", sans-serif;
    color: #f2f2f2;
    line-height: 100%;
    letter-spacing: 0;
    margin-bottom: 35px;
    font-weight: 700;
    font-size: 40px;
    margin-left: 48px;
  }

  p {
    font-weight: 400;
    font-size: 15px;
    line-height: 2;
    letter-spacing: 0;
    margin-left: 48px;
    color: #ffffff;
    font-family: "Manrope", sans-serif;
    margin-bottom: 83px;
  }

  a {
    font-weight: 400;
    font-size: 15px;
    letter-spacing: 0;
    margin-left: 48px;
    padding: 11px 30px;
    width: 146px;
    height: 48px;
    border: 2px solid #fff;
    border-radius: 25px;
    color: #fff;
    text-decoration: none;
    font-family: "Manrope", sans-serif;
    &:hover {
      color: #fff;
      background-color: #000;
      border: #000;
    }
  }

  @media screen and (max-width: 330px) {
    width: 28%;
    max-width: none;
  }
`;

const Card2 = styled.div`
  background-color: #004140;

    img {
    margin-left: 48px;
    margin-top: 48px;
  }

  h1 {
    font-family: "Lexend Deca", sans-serif;
    color: #f2f2f2;
    line-height: 100%;
    letter-spacing: 0;
    margin-bottom: 35px;
    font-weight: 700;
    font-size: 40px;
    margin-left: 48px;
  }

  p {
    font-weight: 400;
    font-size: 15px;
    line-height: 2;
    letter-spacing: 0;
    margin-left: 48px;
    color: #ffffff;
    font-family: "Manrope", sans-serif;
    margin-bottom: 83px;
  }

  a {
    font-weight: 400;
    font-size: 15px;
    letter-spacing: 0;
    margin-left: 48px;
    padding: 11px 30px;
    width: 146px;
    height: 48px;
    border: 2px solid #fff;
    border-radius: 25px;
    color: #fff;
    text-decoration: none;
    font-family: "Manrope", sans-serif;
    &:hover {
      color: #fff;
      background-color: #000;
      border: #000;
    }
  }

  @media screen and (max-width: 330px) {
    width: 28%;
    max-width: none;
  }
`;

function App() {
  return (
    <>
      <Wrapper>
        <Card>
          <img src="./public/Group 2.png" alt="" />
          <h1>SEDANS</h1>
          <p>
            Choose a sedan for its <br /> affordability and excellent <br />{" "}
            fuel economy. Ideal for <br /> cruising in the city or on <br />{" "}
            your next road trip.
          </p>
          <a href="#">Lear More</a>
        </Card>

        <Card1>
          <img src="public/Group 3 (3).png" alt="" />
          <h1>SUVS</h1>
          <p>
            Take an SUV for its spacious <br /> interior, power, and <br />
            versatility. Perfect for your <br /> next family vacation and <br />{" "}
            off-road adventures.
          </p>
          <a href="#">Lear More</a>
        </Card1>

        <Card2>
          <img src="public/Group 4.png" alt="" />
          <h1>LUXURY</h1>
          <p>
            Cruise in the best car brands <br /> without the bloated prices.{" "}
            <br />
            Enjoy the enhanced comfort <br /> of a luxury rental and arrive{" "}
            <br /> in style.
          </p>
          <a href="#">Lear More</a>
        </Card2>
      </Wrapper>
    </>
  );
}

export default App;
