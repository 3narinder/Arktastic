import dynamic from "next/dynamic";
import { css } from "@emotion/css";
import facepaint from "facepaint";

const UIContainerModule = dynamic(() => import("./layout/UIContainerModule"));
const UIRowModule = dynamic(() => import("./layout/UIRowModule"));
const UIColModule = dynamic(() => import("./layout/UIColModule"));
const UIElementModule = dynamic(() => import("./layout/UIElementModule"));

const Sigma = ({ page }) => {
  const breakpoints = [520, 720, 1200];
  const mq = facepaint(breakpoints.map((bp) => `@media (min-width: ${bp}px)`));

  return (
    <>
      {page?.structure?.map((container) => (
        <UIContainerModule cssCompiler={css} key={container.id} container={container}>
          {container?.rows.map((row, id) => (
            <UIRowModule cssCompiler={{ css, mq }} id={id} key={row.id} data={{ row }}>
              {row.columns.map((col, i) => (
                <UIColModule page={page} key={col.id} data={{ col }}>
                  {col.elements?.map((element, i) => (
                    <UIElementModule
                      cssCompiler={{ css, mq }}
                      page={page}
                      key={element.id}
                      data={{ element }}
                    />
                  ))}
                </UIColModule>
              ))}
            </UIRowModule>
          ))}
        </UIContainerModule>
      ))}
    </>
  );
};

export default Sigma;
