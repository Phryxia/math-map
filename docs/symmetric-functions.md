# 대칭함수

# 개요

**대칭함수(symmetric function)** 는 변수를 서로 맞바꾸어도 변하지 않는 다항식이다. $x^3-2x^2+5x-1$ 의 세 근 $\alpha,\beta,\gamma$ 에 대해 $\alpha^2+\beta^2+\gamma^2$ 를 구할 때, [삼차방정식](cubic-equation.md)을 풀어 근을 구하지 않아도 계수만으로 $2^2-2\cdot 5=-6$ 이 나온다. 대칭함수의 이론은 근을 맞바꾸어도 변하지 않는 식을 모두 계수의 다항식으로 적을 수 있음을 보이고, 그 계산에 쓰는 기저를 [분할](partitions.md)로 색인해 정리한다.

# 직관

$x^3-2x^2+5x-1$ 의 세 근을 $\alpha,\beta,\gamma$ 라 하고 $\alpha^2+\beta^2+\gamma^2$ 를 구한다. 근을 구하려면 삼차방정식을 풀어야 하지만, 계수가 이미 근에 대한 정보를 준다. 근과 계수의 관계는 다음 세 식이다.

$$
\begin{gathered}
\alpha+\beta+\gamma=2\cr
\alpha\beta+\beta\gamma+\gamma\alpha=5\cr
\alpha\beta\gamma=1
\end{gathered}
$$

$(\alpha+\beta+\gamma)^2$ 을 펼치면 $\alpha^2+\beta^2+\gamma^2$ 에 $2(\alpha\beta+\beta\gamma+\gamma\alpha)$ 를 더한 것이므로 다음 계산이 나온다.

$$
\alpha^2+\beta^2+\gamma^2=2^2-2\cdot 5=-6
$$

근은 하나도 구하지 않았다.

$\alpha^2+\beta^2+\gamma^2$ 은 세 근의 순서를 바꾸어도 변하지 않고, 계수가 주는 세 식도 그렇다. 순서를 바꾸어도 변하지 않는 식은 전부 이 세 식의 다항식으로 적을 수 있고, 그래서 근의 대칭식은 근을 구하지 않고 계수에서 계산한다.

변하지 않는 식들을 다 적으려면 어떤 지수 조합이 가능한지 세야 한다. 세 변수의 차수 $3$ 짜리 조합은 $x^3$ 류, $x^2y$ 류, $xyz$ 류 셋이고, 이는 $3$ 을 $3$, $2+1$, $1+1+1$ 로 쪼개는 방법이다. 그래서 차수 $d$ 의 대칭식의 기저를 $d$ 의 분할로 색인한다.

# 정의

변수 치환으로 불변인 정수계수 $n$ 변수 다항식들의 환을 $\Lambda_n$ 이라 하자. 분할 $\lambda=(\lambda_1\ge\cdots\ge\lambda_k\gt 0)$ 과 $r\ge 1$ 에 대해 네 가지 대칭함수를 둔다.

| 이름 | 정의 |
| --- | --- |
| 단항식 대칭함수(monomial symmetric function) $m_\lambda$ | $x_1^{\lambda_1}\cdots x_k^{\lambda_k}$ 의 서로 다른 치환상을 모두 더한 것 |
| 기본 대칭함수(elementary symmetric function) $e_r$ | 서로 다른 변수 $r$ 개의 곱을 모두 더한 것 |
| 완전 동차 대칭함수(complete homogeneous symmetric function) $h_r$ | 중복을 허락해 변수 $r$ 개를 곱한 차수 $r$ 단항식을 모두 더한 것 |
| 거듭제곱합(power sum) $p_r$ | $x_1^r+\cdots+x_n^r$ |

$e_\lambda=e_{\lambda_1}\cdots e_{\lambda_k}$ 로 두고 $h_\lambda$, $p_\lambda$ 도 같은 방식으로 둔다.

세 변수에서 $m_{(2,1)}$ 은 다음 합이다.

$$
m_{(2,1)}=x_1^2x_2+x_1^2x_3+x_2^2x_1+x_2^2x_3+x_3^2x_1+x_3^2x_2
$$

직관 절의 세 근에서 $e_1=2$, $e_2=5$, $e_3=1$, $p_2=-6$ 이다. $h_2=m_{(2)}+m_{(1,1)}=p_2+e_2$ 이므로 세 근에서 $h_2=-1$ 이다.

$x_{n+1}=0$ 을 대입하는 사상 $\Lambda_{n+1}\to\Lambda_n$ 으로 변수 개수가 다른 환들을 이으면 역극한이 생긴다. 이 역극한을 **대칭함수환(ring of symmetric functions)** $\Lambda$ 라 하고, 그 원소를 대칭함수라 한다. $\Lambda$ 에서는 $e_r$ 과 $h_r$ 을 모든 $r$ 에서 정의할 수 있다.

# 성질

## 대칭다항식의 기본정리

$\Lambda_n$ 은 $e_1,\dots,e_n$ 으로 생성되는 정수계수 다항식환이고, $e_1,\dots,e_n$ 은 대수적으로 독립이다[^1].

증명은 단항식을 사전식으로 정렬하는 데서 시작한다. 대칭다항식 $f$ 의 최고차 단항식이 $x_1^{a_1}\cdots x_n^{a_n}$ 이면 대칭성에서 $a_1\ge\cdots\ge a_n$ 이고, $e_1^{a_1-a_2}e_2^{a_2-a_3}\cdots e_n^{a_n}$ 의 최고차 단항식이 같다. 차를 취하면 최고차가 내려가므로 유한 번에 끝난다. 독립성은 그 대응이 지수 벡터 사이의 일대일 대응이라는 데서 나온다.

따라서 근의 대칭식은 계수의 다항식이다. 근 $\alpha_i$ 마다 $x-\alpha_i$ 를 곱한 다항식의 계수가 부호를 빼면 $e_r(\alpha)$ 이기 때문이다.

## Newton 항등식

$p_k$ 와 $e_r$ 사이에 다음 관계가 있다.

$$
p_k=e_1p_{k-1}-e_2p_{k-2}+\cdots+(-1)^{k-2}e_{k-1}p_1+(-1)^{k-1}ke_k
$$

$k=1,2,3$ 에서 $p_1=e_1$, $p_2=e_1^2-2e_2$, $p_3=e_1^3-3e_1e_2+3e_3$ 이다. 직관 절의 계산이 $k=2$ 의 경우다. 항등식은 $p_\lambda$ 를 $e_\lambda$ 로 바꾸는 재귀를 주지만, 역방향에는 $k$ 로 나누는 단계가 들어간다. 그래서 $p_\lambda$ 는 계수를 유리수로 넓힌 뒤에야 $\Lambda$ 의 기저가 된다.

## 기본과 완전 동차의 쌍대성

[생성함수](generating-functions.md)로 쓰면 두 족이 서로 역이다. 생성함수는 다음 두 식이다.

$$
\begin{gathered}
\sum_{r\ge 0}e_rt^r=\prod_i(1+x_it)\cr
\sum_{r\ge 0}h_rt^r=\prod_i(1-x_it)^{-1}
\end{gathered}
$$

첫째 식에 $t$ 대신 $-t$ 를 넣은 곱과 둘째 곱을 곱하면 $1$ 이다. 그래서 $k\ge 1$ 이면 $(-1)^re_rh_{k-r}$ 을 $r=0$ 부터 $k$ 까지 더한 값이 $0$ 이다. 이 관계로 $e$ 와 $h$ 가 서로를 생성하고, $\Lambda$ 는 $h_1,h_2,\dots$ 로 생성되는 다항식환이기도 하다.

## 기저와 Hall 내적

$\lbrace m_\lambda\rbrace$, $\lbrace e_\lambda\rbrace$, $\lbrace h_\lambda\rbrace$ 가 $\Lambda$ 의 $\mathbb Z$ 기저이고 $\lbrace p_\lambda\rbrace$ 가 $\Lambda\otimes\mathbb Q$ 의 기저다. $\langle h_\lambda,m_\mu\rangle=\delta_{\lambda\mu}$ 로 정하면 내적이 하나 정해지고, 이 내적에서 정규직교기저가 [Schur 다항식](schur-polynomials.md) $s_\lambda$ 다[^1]. 기저 변환 계수에는 조합론적 뜻이 있다. $h_\mu$ 를 $s_\lambda$ 로 적은 계수가 Kostka 수이고, $p_\mu$ 를 $s_\lambda$ 로 적은 계수가 [대칭군](symmetric-groups.md)의 지표값이다.

# 활용

- Schur 다항식의 정의와 [Littlewood–Richardson 규칙](littlewood-richardson.md). 대칭함수환이 기저를 갖는 환이라는 사실 덕분에 두 Schur 함수의 곱을 다시 Schur 함수의 정수계수 결합으로 적을 수 있다.
- [Galois 이론](galois-theory.md)의 [판별식](discriminant.md)과 [종결식](resultant.md). 근의 차의 제곱의 곱이 대칭식이므로 기본정리로 계수의 다항식이 되고, 그 값으로 근의 중복과 기약성을 판정한다.
- [고윳값](eigenvalues.md)의 특성다항식 계수. $n\times n$ [행렬](matrices.md)의 특성다항식 계수가 고윳값의 기본 대칭함수이고, $e_1$ 이 대각합, $e_n$ 이 [행렬식](determinants.md)이다. 거듭제곱합 $p_k$ 는 $\mathrm{tr}(A^k)$ 이므로 Newton 항등식이 대각합에서 특성다항식을 계산하는 절차를 준다.
- [Pólya 세기 정리](polya-enumeration.md)의 순환 지표. 순환 지표가 거듭제곱합 기저의 원소들의 결합이고, 가중치를 대입하는 단계가 기저 변환이다.

[^1]: I. G. Macdonald, *Symmetric Functions and Hall Polynomials*, 2nd ed., Oxford University Press, 1995, 1 장. 기본정리, Newton 항등식, 네 기저와 Hall 내적을 차례로 다룬다.

# 연관 문서

## 선수지식

- [분할](partitions.md)
- [다항식환](polynomial-rings.md)

## 더 알아보기

- [판별식](discriminant.md)
- [Schur 다항식](schur-polynomials.md)

#combinatorics #algebra #group_theory
