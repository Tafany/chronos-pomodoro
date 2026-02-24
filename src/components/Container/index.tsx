// export { Container } from "./Container";
// O que fizemos aqui: exportamos todo o conteudo da página container atraves do index.tsx
// import { Container } from "./components/Container"; lá no app. Se der erro apague ele e  crt + . (ponto)

import styles from "./style.module.css";

type ContainerProps = {
  children: React.ReactNode;
};

export function Container({ children }: ContainerProps) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
