import styled from "styled-components";

const Footerstyle = styled.footer`
  padding: 1em 1em;
  display: flex;
  justify-content: center;
  font-size: 0.9em;
  color: white;
`;

const Text = styled.p`
  text-align: center;
`;


const Footer =() => {
    return(
    <Footerstyle>
        <Text>@support.com</Text>
    </Footerstyle>
    );
};

export default Footer;
