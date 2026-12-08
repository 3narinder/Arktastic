import { css, cx } from "@emotion/css";

const Lol = ({ data }) => {
  return (
    <main>
      <div
        className={css`
          ${data?.element?.classes}
        `}
      >
        dodo
      </div>
    </main>
  );
};

export default Lol;
export async function getServerSideProps({ query }) {
  let data = {
    element: {
      tag: "h1",
      classes: {
        paddingTop: "20px",
        paddingBottom: "120px",
        background: "teal",
        color: "#fff",
      },
    },
  };

  return { props: { data } };
}
