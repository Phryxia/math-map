# Seifert 올뭉치

# 개요

**Seifert 올뭉치(Seifert fibered space)** 는 서로 겹치지 않는 원들로 채워지고, 각 원의 근방이 표준 모양인 3 차원 다양체다. 3 구면 $S^3$ 은 삼엽매듭 모양의 원들로 겹치지 않게 채울 수 있는데, 그러면 두 원만 예외이고 그 둘 근처의 원들은 예외인 원을 두 번이나 세 번 감는다. 이런 원들의 배열을 몇 개의 정수로 적으면, 3 다양체의 기본군과 그 다양체가 갖는 기하가 그 정수들로 계산된다.

# 직관

$S^3=\lbrace(z_1,z_2)\in\mathbb C^2:\vert z_1\vert^2+\vert z_2\vert^2=1\rbrace$ 위에서 단위 복소수 $t$ 가 다음 식으로 움직인다고 하자.

$$
t\cdot(z_1,z_2)=(t^2z_1,\ t^3z_2)
$$

$z_1,z_2$ 가 둘 다 $0$ 이 아니면 $t$ 가 원을 한 바퀴 도는 동안 점은 원환면 $\vert z_1\vert=\mathrm{const}$ 위에서 한 방향으로 두 바퀴, 다른 방향으로 세 바퀴 돈다. 이 궤도는 [원환면 매듭](torus-knots.md) $T_{2,3}$, 곧 삼엽매듭이다. 서로 다른 궤도는 겹치지 않으므로 $S^3$ 은 삼엽매듭들로 채워진다.

예외는 두 원이다. $z_2=0$ 인 원 $\vert z_1\vert=1$ 위의 점은 $t$ 가 한 바퀴 돌 때 그 원을 두 바퀴 돌므로, 궤도는 이 원 하나다. 그 근처의 궤도는 이 원을 두 번 감고 나서 닫힌다. $z_1=0$ 인 원에서는 근처의 궤도가 세 번 감는다.

[올화](fibrations.md) 문서의 Hopf 올화에서는 $t\cdot(z_1,z_2)=(tz_1,tz_2)$ 의 궤도가 모두 같은 모양이고, 어느 원의 근방도 원판과 원의 곱이다. 위의 분해에서는 이 곱 구조가 두 원 근처에서 깨지고, 깨진 모양을 감는 횟수 $2$ 와 $3$ 이 기록한다.

# 정의

## 올이 있는 꽉 찬 원환면

$\mu\ge 1$ 과 $\nu$ 가 서로소인 정수라 하자. 원판과 선분의 곱 $D^2\times\lbrack 0,1\rbrack$ 에서 $(x,1)$ 을 $(e^{2\pi i\nu/\mu}x,0)$ 에 붙이면 꽉 찬 원환면이 된다. 선분 $\lbrace x\rbrace\times\lbrack 0,1\rbrack$ 들이 이어져 원이 되는데, 가운데 $x=0$ 의 원은 한 번 지나 닫히고 나머지 원은 $\mu$ 번 지나서 닫힌다.

이 원들로 나눈 꽉 찬 원환면을 **올이 있는 꽉 찬 원환면(fibered solid torus)** $T(\mu,\nu)$ 라 한다. $\mu=1$ 이면 원판과 원의 곱이다. 직관 절의 예외인 원의 근방은 $\mu=2$ 와 $\mu=3$ 인 것이다.

## Seifert 올뭉치

닫힌 3 다양체 $M$ 이 서로 겹치지 않는 원들로 나뉘어 있고, 각 원이 아래 조건을 만족하는 근방을 가질 때 $M$ 을 Seifert 올뭉치라 하고 그 원들을 **올(fiber)** 이라 한다. 근방은 올들의 합집합이고, 올을 올로 보내는 위상동형으로 어떤 $T(\mu,\nu)$ 와 같으며, 그 원은 가운데 원으로 간다.

이때 $\mu$ 를 그 올의 **중복도(multiplicity)** 라 한다. 중복도가 $1$ 이면 **정칙 올(regular fiber)**, $2$ 이상이면 **예외 올(exceptional fiber)** 이다. 직관 절의 분해에서 예외 올은 중복도 $2$ 와 $3$ 의 둘이다.

## 밑 orbifold

올 하나를 점 하나로 줄인 몫공간 $B$ 는 곡면이다. 예외 올이 간 점을 중복도 $\mu$ 의 원뿔점(cone point)으로 표시한 것을 **밑 orbifold(base orbifold)** 라 한다. 원뿔점 $\mu_1,\dots,\mu_k$ 를 가진 $B$ 의 **orbifold Euler 표수** 는 다음 값이다.

$$
\chi(B)=\chi(\vert B\vert)-\sum\Bigl(1-\frac{1}{\mu_i}\Bigr)
$$

합은 원뿔점 $i=1,\dots,k$ 에 걸친다. $\vert B\vert$ 는 원뿔점 표시를 지운 곡면이다. 직관 절에서 $\vert B\vert$ 는 구면이고 원뿔점이 $2$, $3$ 이므로 $\chi(B)=2-1/2-2/3=5/6$ 이다.

# 성질

## 예외 올의 개수

$T(\mu,\nu)$ 안에서 예외 올은 가운데 원 하나뿐이다. 그래서 예외 올은 서로 떨어져 있고, $M$ 이 콤팩트하므로 유한 개다.

## Seifert 불변량

$M$ 과 $\vert B\vert$ 가 방향 가능하면 $M$ 은 아래 자료로 올을 보존하는 위상동형을 빼고 정해진다[^1].

- $\vert B\vert$ 의 종수 $g$.
- 예외 올마다 서로소인 정수 쌍 $(\alpha_i,\beta_i)$, $0\lt\beta_i\lt\alpha_i$. $\alpha_i$ 는 중복도다.
- 정칙 올로 된 원다발이 얼마나 꼬였는지를 재는 정수 $b$.

이 자료로 **Euler 수(Euler number)** 를 다음 값으로 둔다.

$$
e(M)=-\Bigl(b+\sum\frac{\beta_i}{\alpha_i}\Bigr)
$$

합은 예외 올 $i=1,\dots,k$ 에 걸친다. 예외 올이 없으면 $M$ 은 원을 올로 하는 올다발이고 $e(M)$ 은 그 다발의 Euler 수다. Hopf 올화는 $g=0$, $k=0$ 이고 $e=\pm 1$ 이다.

## 기본군

정칙 올 하나가 나타내는 원소를 $h$ 라 하자. 고리 $\gamma$ 를 따라 기준점을 옮기며 그 점을 지나는 정칙 올을 따라가면 처음의 올로 돌아오므로 $\gamma h\gamma^{-1}=h^{\pm 1}$ 이고, $h$ 가 생성하는 부분군은 정규부분군이다. $M$ 과 $\vert B\vert$ 가 방향 가능하고 $g=0$ 이면 $h$ 는 중심 원소이고, 기본군은 다음 표시를 갖는다.

$$
\pi_1(M)=\langle c_1,\dots,c_k,h\mid \lbrack c_i,h\rbrack=1,\ c_i^{\alpha_i}h^{\beta_i}=1,\ c_1\cdots c_k=h^{b}\rangle
$$

$c_i$ 는 $i$ 번째 원뿔점을 한 바퀴 도는 고리를 올린 것이다. 원환면 매듭 $T_{p,q}$ 의 여집합은 원판 위에 원뿔점 $p$, $q$ 를 가진 Seifert 올뭉치이고, 원환면 매듭 문서의 기본군 $\langle x,y\mid x^p=y^q\rangle$ 에서 중심 원소 $x^p$ 가 정칙 올이다.

반대 방향도 성립한다. 닫힌 방향 가능 기약 3 다양체의 기본군이 무한이고 무한 순환 정규부분군을 가지면 그 다양체는 Seifert 올뭉치다. 이것을 **Seifert 올뭉치 정리(Seifert fibered space theorem)** 라 하고, Gabai 와 Casson–Jungreis 가 마지막 경우를 증명했다[^2].

## 여섯 기하

$M$ 이 받는 기하는 $\chi(B)$ 의 부호와 $e(M)$ 이 $0$ 인지로 정해진다[^3].

| 밑 orbifold 의 Euler 표수 | Euler 수 0 | Euler 수 0 아님 |
| --- | --- | --- |
| 양수 | $S^2\times\mathbb R$ | $S^3$ |
| 0 | $\mathbb E^3$ | $\mathrm{Nil}$ |
| 음수 | $\mathbb H^2\times\mathbb R$ | $\widetilde{\mathrm{SL}(2,\mathbb R)}$ |

직관 절의 $S^3$ 은 $\chi(B)=5/6\gt 0$ 이고 기본군이 유한하므로 $e\ne 0$ 이어서 $S^3$ 칸이다. 3 차원 원환면 $T^3$ 은 원환면 위의 곱다발이라 $\chi(B)=0$, $e=0$ 이고 $\mathbb E^3$ 칸이다.

## Brieskorn 구면

서로소인 $p,q,r\ge 2$ 에 대해 다음 집합을 **Brieskorn 구면(Brieskorn sphere)** $\Sigma(p,q,r)$ 라 한다.

$$
\Sigma(p,q,r)=\lbrace z\in\mathbb C^3:z_1^p+z_2^q+z_3^r=0\rbrace\cap S^5
$$

$t\cdot z=(t^{qr}z_1,t^{pr}z_2,t^{pq}z_3)$ 가 이 집합을 보존하고, 그 궤도가 원뿔점 $p,q,r$ 을 가진 구면 위의 Seifert 올뭉치 구조를 준다. 호몰로지는 $S^3$ 과 같다.

$\Sigma(2,3,5)$ 는 $\chi(B)=2-1/2-2/3-4/5=1/30\gt 0$ 이라 $S^3$ 기하이고, 기본군은 위수 $120$ 의 이항 정이십면체군이다. 이것이 Poincaré 호몰로지 구면이다. $\Sigma(2,3,7)$ 은 $\chi(B)=-1/42\lt 0$ 이라 $\widetilde{\mathrm{SL}(2,\mathbb R)}$ 기하이고 기본군이 무한이다.

# 활용

- 기하화. [기하화 정리](geometrization.md)의 JSJ(Jaco–Shalen–Johannson) 분해는 소수 3 다양체를 비압축 원환면으로 잘라 Seifert 올뭉치와 atoroidal 조각으로 나누고, 여덟 기하 가운데 여섯이 Seifert 올뭉치의 기하다.
- 렌즈 공간. [렌즈 공간](lens-spaces.md) $L(p,q)$ 는 예외 올이 많아야 둘인 구면 위의 Seifert 올뭉치다. $S^3$ 위의 작용 $t\cdot(z_1,z_2)=(tz_1,t^{q}z_2)$ 가 순환군 작용과 교환하므로 몫으로 내려간다.
- [순간자 Floer 호몰로지](instanton-floer-homology.md). 순간자 Floer 호몰로지에서 Fintushel 과 Stern 은 Brieskorn 구면의 Seifert 구조로 기약 표현을 세어 Floer 군을 계산했다. [Casson 불변량](casson-invariant.md)도 같은 방법으로 $\Sigma(p,q,r)$ 에서 계산된다.
- 특이점의 고리. [Milnor 올화](milnor-fibration.md)에서 가중 동차 다항식의 고립 특이점을 작은 구면으로 자른 고리는 Brieskorn 구면처럼 원 작용을 받아 Seifert 올뭉치다.

[^1]: H. Seifert, "Topologie dreidimensionaler gefaserter Räume", *Acta Mathematica* 60 (1933), 147–238. 방향과 부호의 관례는 P. Orlik, *Seifert Manifolds*, Lecture Notes in Mathematics 291, Springer, 1972 를 따른다.

[^2]: D. Gabai, "Convergence groups are Fuchsian groups", *Annals of Mathematics* 136 (1992), 447–510. A. Casson, D. Jungreis, "Convergence groups and Seifert fibered 3-manifolds", *Inventiones Mathematicae* 118 (1994), 441–456.

[^3]: P. Scott, "The geometries of 3-manifolds", *Bulletin of the London Mathematical Society* 15 (1983), 401–487.

# 연관 문서

## 선수지식

- [올화](fibrations.md)
- [원환면 매듭](torus-knots.md)

## 더 알아보기

- [기하화 정리](geometrization.md)

#topology #algebraic_topology #differential_geometry
