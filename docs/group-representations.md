# 군의 표현

# 개요

**군의 표현(group representation)** 은 [군](groups.md)의 각 원소를 [행렬](matrices.md) 하나로 나타내되 군의 곱이 행렬의 곱이 되게 하는 것이다. 정삼각형을 제자리로 보내는 회전과 반사 여섯 개는 평면의 $2\times2$ 회전 행렬과 반사 행렬로 적히고, 둘을 잇달아 하는 결과가 행렬 곱으로 계산된다. 표현은 군을 행렬로 옮겨 [고윳값](eigenvalues.md)과 대각합 같은 선형대수의 도구로 군의 구조를 분석한다.

# 직관

정삼각형의 중심을 원점에 두면, 삼각형을 제자리로 보내는 회전과 반사 여섯 개가 각각 평면의 $2\times2$ 행렬이 된다. $120^\circ$ 회전과 가로축에 대한 반사는 다음 행렬이다.

$$
R=\begin{pmatrix}-\frac12&-\frac{\sqrt3}2\cr \frac{\sqrt3}2&-\frac12\end{pmatrix},\thinspace F=\begin{pmatrix}1&0\cr 0&-1\end{pmatrix}
$$

반사한 뒤 회전한 결과는 행렬 곱 $RF$ 이고, $R^3$ 과 $F^2$ 은 단위행렬이다. 도형을 움직이는 계산이 행렬 계산이 된다.

여섯 행렬의 대각합을 구하면 단위행렬은 $2$, 두 회전은 $-1$, 세 반사는 $0$ 이다. 대각합은 기저를 바꿔도 변하지 않으므로, 좌표를 어떻게 잡든 이 세 값이 남는다. 회전끼리, 반사끼리 값이 같다.

여섯 변환이 꼭짓점 셋을 옮기는 것은 집합 위의 [군 작용](group-actions.md)이다. 표현은 같은 변환을 평면 위의 행렬로 적은 것이고, 지표는 그 대각합의 목록이다.

# 정의

## 표현

체 $k$ 위 [벡터 공간](vector-spaces.md) $V$ 와 다음 군 준동형의 쌍이 $G$ 의 **표현(group representation)** 이다.

$$
\rho : G \to \mathrm{GL}(V)
$$

$\dim V$ 를 표현의 **차수(degree)** 라 한다. 아래에서 $G$ 는 유한군이고 $k$ 는 [복소수](complex-numbers.md) 체 $\mathbb C$ 다.

직관 절의 $R$, $F$ 와 그 곱들은 $S_3$ 의 $\mathbb C^2$ 위 표현이고 차수는 $2$ 다.

기본 예로 다음 네 가지가 있다.

- 자명표현: $V=k$, 모든 $g$ 가 항등사상.
- 순열표현: $G$ 가 유한집합 $X$ 에 작용할 때 $V=k^X$ 에 좌표 치환으로 작용.
- 정규표현: $X=G$ 에 왼쪽 곱으로 작용시킨 순열표현. 차수는 $|G|$ 다.
- 1차원 표현: 준동형 $G \to k^{\times}$ 다. 아벨군에서는 이것이 전부다.

## 부분표현과 기약표현

부분공간 $W \subseteq V$ 가 모든 $g$ 에 대해 $\rho(g)W \subseteq W$ 를 만족하면 **부분표현(subrepresentation)** 이다. $V \neq 0$ 이고 부분표현이 $0$ 과 $V$ 뿐이면 $V$ 는 **기약(irreducible)** 이다.

$S_3$ 의 순열표현 $\mathbb C^3$ 에서 $(1,1,1)$ 이 생성하는 직선은 부분표현이다. 직관 절의 $2$ 차 표현은 기약이다. $R$ 의 고유직선 둘을 $F$ 가 서로 바꾸므로 모든 원소가 함께 보존하는 직선이 없다.

두 표현 $(\rho, V)$ 와 $(\sigma, W)$ 사이의 **얽힘사상(intertwining map)** 은 모든 $g\in G$ 에 대해 다음 등식을 만족하는 [선형사상](linear-maps.md) $f : V \to W$ 다.

$$
f \circ \rho(g) = \sigma(g) \circ f
$$

그 전체를 $\mathop{\mathrm{Hom}}\nolimits_G(V, W)$ 로 쓴다.

## 지표

표현 $(\rho, V)$ 의 **지표(character)** 는 다음 식으로 정의되는 함수 $\chi_V : G \to \mathbb C$ 다.

$$
\chi_V(g) = \mathrm{tr} \rho(g)
$$

직관 절의 $2$ 차 표현의 지표는 항등원에서 $2$, 회전에서 $-1$, 반사에서 $0$ 이다. [켤레류](conjugacy-classes.md) 위에서 상수인 함수 $G\to\mathbb C$ 를 **류함수(class function)** 라 한다.

류함수 공간의 내적은 다음 식으로 정한다.

$$
\langle \chi, \psi \rangle = \frac{1}{|G|} \sum \chi(g) \overline{\psi(g)}
$$

합은 $G$ 의 모든 원소 $g$ 에 걸친다.

# 성질

## 군환 위의 가군

표현 $(\rho,V)$ 를 주는 것과 $V$ 를 [군환](group-rings.md) $k[G]$ 위의 [가군](modules.md)으로 만드는 것은 동치다. $g$ 의 작용을 $\rho(g)$ 로 두고 선형으로 넓히면 된다. 그래서 표현론의 정리들은 군환 위 가군의 정리로 옮겨진다.

## 지표의 기본 성질

- $\chi_V(1) = \dim V$ 다.
- $\chi_V(hgh^{-1}) = \chi_V(g)$ 이므로 지표는 류함수다.
- $\chi_{V \oplus W} = \chi_V + \chi_W$ 와 $\chi_{V \otimes W} = \chi_V \cdot \chi_W$ 가 성립한다. 두 번째는 [텐서곱](tensor-products.md)의 성질이다.
- $\rho(g)$ 는 $g^{\lvert G \rvert} = 1$ 때문에 대각화 가능하고 고윳값이 1의 거듭제곱근이므로 $\chi_V(g^{-1}) = \overline{\chi_V(g)}$ 다.

## Maschke 정리

Maschke 정리에 따르면, $G$ 가 유한군이고 $\mathrm{char} k$ 가 $\lvert G \rvert$ 를 나누지 않을 때 $G$ 의 모든 유한차원 표현은 기약표현의 직합이다[^2].

증명은 부분표현 $W \subseteq V$ 를 잡고 임의의 사영 $\pi : V \to W$ 를 다음 식으로 평균 내는 데서 시작한다.

$$
\pi_0 = \frac{1}{|G|} \sum \rho(g)\thinspace \pi\thinspace \rho(g)^{-1}
$$

합은 모든 $g\in G$ 에 걸친다. $\pi_0$ 은 $W$ 위에서 항등이고 상이 $W$ 이며 모든 $\rho(h)$ 와 교환한다. 따라서 $\ker \pi_0$ 이 부분표현이 되어 $V = W \oplus \ker \pi_0$ 이고, 차원에 대한 귀납으로 완전 분해를 얻는다.

$\mathrm{char} k$ 가 $\lvert G \rvert$ 를 나누는 modular 상황에서는 $1/\lvert G \rvert$ 를 쓸 수 없어 정리가 실패한다. $\mathbb Z/p$ 의 $\mathbb F_p$ 위 2차원 표현 중 분해되지 않는 것이 있다.

## Schur 보조정리

Schur 보조정리에 따르면, $V$ 와 $W$ 가 기약표현일 때 $\mathop{\mathrm{Hom}}\nolimits_G(V, W)$ 는 $V \not\cong W$ 이면 $0$ 이고 $V \cong W$ 이면 $\mathbb{C}\cdot \mathrm{id}$ 다.

증명은 $f \neq 0$ 이면 $\ker f$ 와 $\mathrm{im} f$ 가 부분표현이라는 데서 시작한다. 기약성으로 $f$ 는 동형이다. $V = W$ 인 경우 $\mathbb C$ 가 대수적으로 닫혀 있어 $f$ 는 고윳값 $\lambda$ 를 가지고, $f - \lambda \cdot \mathrm{id}$ 도 얽힘사상이면서 가역이 아니므로 $0$ 이다.

기약표현 위에서 $G$ 와 교환하는 연산자는 스칼라뿐이고, 아래 직교관계와 물리의 선택 규칙이 여기서 따라온다.

## 직교관계

제1 직교관계에 따르면, 기약표현의 지표들은 류함수 공간의 정규직교 기저를 이루고 다음 등식이 성립한다.

$$
\langle \chi_i, \chi_j \rangle = \delta_{ij}
$$

증명은 $\mathrm{Hom}(V, W)$ 에 $g \cdot f = \sigma(g) f \rho(g)^{-1}$ 로 표현 구조를 주는 데서 시작한다. 그러면 지표는 $\chi_W \overline{\chi_V}$ 이고 불변원소의 공간은 $\mathop{\mathrm{Hom}}\nolimits_G(V, W)$ 다. 다음 평균 연산자는 불변부분공간 위로 가는 사영이다.

$$
P = \frac{1}{|G|}\sum \rho(g)
$$

합은 모든 $g\in G$ 에 걸치고, $\mathrm{tr} P$ 가 불변부분공간의 차원과 같다. 두 계산에서 $\langle \chi_W, \chi_V \rangle = \dim \mathop{\mathrm{Hom}}\nolimits_G(V, W)$ 이고, Schur 보조정리가 우변을 $0$ 또는 $1$ 로 만든다.

여기서 다음 네 결과가 따른다.

- 기약 분해 $V \cong \bigoplus V_i^{\oplus m_i}$ 에서 중복도는 $m_i = \langle \chi_V, \chi_i \rangle$ 다.
- $V$ 가 기약일 필요충분조건은 $\langle \chi_V, \chi_V \rangle = 1$ 이다.
- 지표가 같으면 표현이 동형이다.
- 류함수 공간의 차원이 켤레류 수이므로 기약표현의 개수는 켤레류의 개수와 같다.

제2 직교관계에 따르면, 켤레류 대표 $g$ 와 $h$ 에 대해 [지표표](character-table.md)의 열도 직교한다. $g$ 와 $h$ 가 켤레이면 다음 등식이 성립하고, 켤레가 아니면 같은 합이 $0$ 이다.

$$
\sum \chi_i(g) \overline{\chi_i(h)} = |C_G(g)|
$$

합은 모든 기약 지표 $\chi_i$ 에 걸친다.

## 정규표현의 분해

정규표현의 지표는 $\chi_{\mathrm{reg}}(1) = \lvert G \rvert$ 이고 $g \neq 1$ 에서 $0$ 이다. 따라서 다음 등식이 성립한다.

$$
\langle \chi_{\mathrm{reg}}, \chi_i \rangle = \frac{1}{|G|}\thinspace |G| \cdot \overline{\chi_i(1)} = \dim V_i
$$

정규표현은 각 기약표현을 그 차수만큼 포함하므로 다음 동형과 차수 공식이 나온다.

$$
\begin{gathered}
\mathbb{C}[G] \thickspace\cong\thickspace \bigoplus V_i^{\oplus \dim V_i}\cr
\sum (\dim V_i)^2 = |G|
\end{gathered}
$$

직합과 합은 모든 기약표현 $V_i$ 에 걸친다. 차수 공식은 기약표현의 차수를 제약한다. 각 차수가 $|G|$ 를 나눈다는 정리를 더하면 후보가 거의 남지 않는다.

## S₃ 의 지표표

$S_3$ 의 켤레류는 항등원, 호환 3개, 3-순환 2개로 셋이다. 기약표현도 셋이고, 차수 공식 $1+1+4=6$ 이 유일한 해다.

| 기약표현 | e (1개) | 호환 (3개) | 3-순환 (2개) |
| --- | --- | --- | --- |
| 자명 $1$ | 1 | 1 | 1 |
| 부호 $\mathrm{sgn}$ | 1 | -1 | 1 |
| 표준 $V$ (2차) | 2 | 0 | -1 |

이 표로 지표 내적을 계산하면 두 표현은 다음 표처럼 분해된다.

| 표현 | 차수 | 분해 |
| --- | --- | --- |
| 순열표현 $\mathbb C^3$ | 3 | $1\oplus V$ |
| 정규표현 $\mathbb C[S_3]$ | 6 | $1\oplus\mathrm{sgn}\oplus V^{\oplus2}$ |

정규표현에서 각 기약표현이 자기 차수만큼 나타나므로 $1+1+2\cdot2=6$ 이다.

# 활용

## 순열표현의 분해

순열표현의 지표는 고정점 개수이므로 다음 등식이 성립한다.

$$
\langle \chi_X, 1 \rangle = \frac{1}{|G|}\sum |X^g|
$$

합은 모든 $g\in G$ 에 걸치고, 우변은 궤도의 개수다. Burnside 세기 보조정리를 지표로 쓰면 이 등식이 된다.

## 대칭성이 있는 문제

- 분자의 진동 모드는 대칭군의 표현이고, 기약 성분으로 분해하면 어떤 모드가 적외선이나 Raman 에서 관측되는지가 결정된다. 선택 규칙은 Schur 보조정리의 귀결이다.
- 대칭 연산과 교환하는 Hamiltonian 은 각 기약 성분 위에서 스칼라로 작용하므로, 결정의 대칭군 표현이 에너지 준위의 겹침을 설명한다.
- 자기동형군이 큰 [그래프](graphs.md)는 인접행렬을 기약 성분별로 블록화할 수 있어 [그래프 Laplacian](graph-laplacian.md)의 스펙트럼 계산이 쉬워진다. 대칭행렬의 블록 대각화는 [스펙트럼 정리](spectral-theorem.md)와 같은 그림이다.

## 군 위의 Fourier 해석

$G$ 가 유한 아벨군이면 모든 기약표현이 1차원이고 지표들은 준동형 $G \to \mathbb C^{\times}$ 다. 이들이 $\mathbb C[G]$ 의 정규직교 기저이므로 임의의 함수 $f$ 를 다음 두 식으로 전개한다.

$$
\begin{gathered}
f(g) = \sum \hat{f}(\chi)\thinspace \chi(g)\cr
\hat{f}(\chi) = \frac{1}{|G|}\sum f(g) \overline{\chi(g)}
\end{gathered}
$$

첫 합은 모든 지표 $\chi$ 에, 둘째 합은 모든 $g\in G$ 에 걸친다. $G=\mathbb Z/n$ 이면 지표가 $\chi_k(j) = e^{2\pi i jk/n}$ 이고 위 식이 [이산 Fourier 변환](fourier.md)이다. 비아벨군으로 확장하면 행렬 값을 갖는 [Fourier 변환](fourier-transform.md)이 된다[^1].

## 군의 구조 판정

- 기약표현의 차수는 $|G|$ 를 나눈다. [Sylow 정리](sylow-theorems.md)의 세기와 결합하면 작은 위수 군의 단순성 판정이 강해진다.
- 두 소수만으로 이루어진 위수의 군은 [가해군](solvable-groups.md)이라는 [Burnside 의 pᵃqᵇ 정리](burnside-pq-theorem.md)는 지표 이론으로 증명된다.
- 기약 지표 하나를 고정해 $\chi(g)=\chi(1)$ 인 원소를 모으면 그 표현의 핵이고, 이런 핵들의 교집합으로 모든 정규부분군을 얻는다. 지표표만으로 단순군 여부를 판정할 수 있다.

[^1]: Wikipedia, Character theory, https://en.wikipedia.org/wiki/Character_theory

[^2]: Wikipedia, Maschke's theorem, https://en.wikipedia.org/wiki/Maschke%27s_theorem

# 연관 문서

## 선수지식

- [군 작용](group-actions.md)
- [고윳값](eigenvalues.md)

## 더 알아보기

### 구조와 분류

- [군환](group-rings.md)
- [지표표](character-table.md)
- [유도 표현](induced-representations.md)
- [Peter–Weyl 정리](peter-weyl.md)
- [Tannaka 쌍대성](tannaka-duality.md)
- [Schur–Weyl 쌍대성](schur-weyl-duality.md)
- [Specht 가군](specht-modules.md)
- [Iwahori–Hecke 대수](iwahori-hecke-algebras.md)
- [유한 단순군 분류](finite-simple-groups.md)
- [Jordan 의 유한 선형군 정리](jordan-finite-linear-groups.md)

### 다른 분야에서 쓰이는 곳

- [구면조화함수](spherical-harmonics.md)
- [Dirichlet L 함수](dirichlet-l-functions.md)
- [Artin L 함수](artin-l-functions.md)
- [Langlands 강령](langlands-program.md)
- [준무작위 군](quasirandom-groups.md)

#group_theory #linear_algebra
