# Cartan 부분대수

# 개요

**Cartan 부분대수(Cartan subalgebra)** 는 [Lie 대수](lie-algebras.md) 안에서 서로 교환하는 원소를 더 늘릴 수 없을 만큼 모은 부분대수다. 대각합이 $0$ 인 $3\times3$ 행렬의 Lie 대수 $\mathfrak{sl}(3)$ 을 행렬 단위 $E_{12}$, $E_{13}$, $E_{23}$, $E_{21}$, $E_{31}$, $E_{32}$ 와 대각행렬로 나누어 보면, 대각행렬로 교환자를 취할 때 각 $E_{ij}$ 에는 수가 곱해질 뿐이다. 대각행렬 전체가 $\mathfrak{sl}(3)$ 의 Cartan 부분대수이고, 일반 Lie 대수에서도 Cartan 부분대수를 하나 잡으면 Lie 대수 전체가 이렇게 한 방향씩 갈라진다.

# 직관

Lie 대수 $\mathfrak g$ 의 구조를 보려면 원소 하나의 딸림표현 $(\mathrm{ad}\thinspace H)(X)=[H,X]$ 로 $\mathfrak g$ 를 고유공간으로 나눈다. $\mathfrak{sl}(3)$ 에서 $H_0=\mathrm{diag}(1,-1,0)$ 을 잡는다. 대각행렬 $H=\mathrm{diag}(h_1,h_2,h_3)$ 에 대해 다음 등식이 성립한다.

$$
[H,E_{ij}]=(h_i-h_j)E_{ij}
$$

그래서 $\mathrm{ad}\thinspace H_0$ 이 각 원소에 곱하는 고윳값을 다음 표에 적는다.

| 원소 | $E_{12}$ | $E_{21}$ | $E_{13}$ | $E_{32}$ | $E_{23}$ | $E_{31}$ | 대각행렬 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 고윳값 | $2$ | $-2$ | $1$ | $1$ | $-1$ | $-1$ | $0$ |

고윳값 $1$ 의 고유공간은 $E_{13}$ 과 $E_{32}$ 가 함께 든 2차원이라, 원소 하나로는 $\mathfrak g$ 가 끝까지 갈라지지 않는다. 대각행렬 $H_1=\mathrm{diag}(1,1,-2)$ 를 더하면 $\mathrm{ad}\thinspace H_1$ 은 $E_{13}$ 에 $3$, $E_{32}$ 에 $-3$ 을 곱하므로 둘이 갈린다. 대각행렬끼리는 교환하므로 이들의 $\mathrm{ad}$ 도 교환하고, 대각행렬 전체를 함께 쓰면 각 $E_{ij}$ 가 혼자서 하나의 공통 고유공간을 이룬다.

대각행렬이 아닌 행렬은 더할 수 없다. 모든 대각행렬 $H$ 에 대해 $[H,X]$ 가 다시 대각행렬이면 $X$ 의 비대각 성분 $x_{ij}$ 에 $h_i-h_j$ 를 곱한 값이 전부 $0$ 이어야 하므로 $X$ 가 대각행렬이다. 이렇게 더 늘릴 수 없는 대각행렬 전체가 Cartan 부분대수다. 근은 $E_{ij}$ 에 곱해지는 수 $h_i-h_j$ 를 $H$ 의 함수로 본 것이다.

# 정의

## 정규화자

$\mathfrak g$ 의 부분대수 $\mathfrak h$ 의 **정규화자(normalizer)** 는 다음 부분대수다.

$$
N_{\mathfrak g}(\mathfrak h)=\lbrace X\in\mathfrak g:[X,\mathfrak h]\subset\mathfrak h\rbrace
$$

$\mathfrak h$ 는 항상 $N_{\mathfrak g}(\mathfrak h)$ 에 포함된다. 직관 절의 마지막 문단은 $\mathfrak{sl}(3)$ 의 대각행렬 전체 $\mathfrak h$ 에 대해 $N_{\mathfrak g}(\mathfrak h)=\mathfrak h$ 임을 계산한 것이다.

## Cartan 부분대수

유한차원 Lie 대수 $\mathfrak g$ 의 부분대수 $\mathfrak h$ 가 멱영이고 $N_{\mathfrak g}(\mathfrak h)=\mathfrak h$ 이면 $\mathfrak h$ 를 **Cartan 부분대수** 라 한다[^1]. 두 번째 조건을 **자기 정규화(self-normalizing)** 라 한다.

$\mathfrak{sl}(3)$ 의 대각행렬 전체는 가환이라 $[\mathfrak h,\mathfrak h]=0$ 이므로 멱영이고, 직관 절의 계산으로 자기 정규화다. 따라서 Cartan 부분대수다.

$H_0$ 의 상수배 전체 $\mathbb CH_0$ 은 가환이라 멱영이지만, 모든 대각행렬이 $H_0$ 과 교환하므로 정규화자가 대각행렬 전체다. 자기 정규화가 아니므로 Cartan 부분대수가 아니다.

## 근과 근공간

Cartan 부분대수 $\mathfrak h$ 의 쌍대공간 $\mathfrak h^\ast$ 의 원소 $\alpha$ 에 대해 다음 부분공간을 둔다.

$$
\mathfrak g_\alpha=\lbrace X\in\mathfrak g:[H,X]=\alpha(H)X\rbrace
$$

여기서 등식은 모든 $H\in\mathfrak h$ 에서 성립해야 한다. $\alpha\ne0$ 이고 $\mathfrak g_\alpha\ne0$ 이면 $\alpha$ 를 **근(root)**, $\mathfrak g_\alpha$ 를 **근공간(root space)** 이라 한다. $\mathfrak h$ 의 차원을 $\mathfrak g$ 의 **랭크(rank)** 라 한다.

$\mathfrak{sl}(3)$ 에서 $\varepsilon_i(H)=h_i$ 로 두면 근은 $\varepsilon_i-\varepsilon_j$ ($i\ne j$) 여섯 개이고, 근공간 $\mathfrak g_{\varepsilon_i-\varepsilon_j}$ 는 $E_{ij}$ 의 상수배 전체다. 대각합이 $0$ 인 대각행렬은 2차원이므로 랭크는 $2$ 다. 같은 계산으로 $\mathfrak{sl}(n)$ 의 랭크는 $n-1$ 이다.

# 성질

## 정칙 원소와 존재

$x\in\mathfrak g$ 에 대해 $\mathrm{ad}\thinspace x$ 의 일반화 $0$ 고유공간 $\mathfrak g_0(\mathrm{ad}\thinspace x)$ 는 어떤 $m$ 에서 $(\mathrm{ad}\thinspace x)^my=0$ 이 되는 $y\in\mathfrak g$ 전체다. 이 차원이 가장 작은 $x$ 를 **정칙 원소(regular element)** 라 한다. 정칙 원소 $x$ 에 대해 $\mathfrak g_0(\mathrm{ad}\thinspace x)$ 는 Cartan 부분대수이고, 따라서 복소수 위의 유한차원 Lie 대수는 Cartan 부분대수를 가진다[^1].

직관 절의 $H_0$ 은 표의 고윳값 가운데 $0$ 이 대각행렬 쪽에만 있으므로 $\mathfrak g_0(\mathrm{ad}\thinspace H_0)$ 이 대각행렬 전체이고, 정칙 원소다. $H_0$ 하나로는 고유공간이 끝까지 갈라지지 않았지만 그 $0$ 고유공간이 Cartan 부분대수다.

증명은 $\mathfrak h=\mathfrak g_0(\mathrm{ad}\thinspace x)$ 로 두는 데서 시작한다.

1. 자기 정규화. $[y,\mathfrak h]\subset\mathfrak h$ 이면 $x\in\mathfrak h$ 이므로 $[x,y]\in\mathfrak h$ 이고, $(\mathrm{ad}\thinspace x)^m[x,y]=0$ 에서 $(\mathrm{ad}\thinspace x)^{m+1}y=0$ 이므로 $y\in\mathfrak h$ 다.
2. 멱영. $z\in\mathfrak h$ 의 $\mathrm{ad}\thinspace z$ 를 $\mathfrak h$ 에 제한한 것이 멱영이 아니면 $x$ 근처의 $x+tz$ 에서 일반화 $0$ 고유공간의 차원이 줄어 정칙성에 어긋난다. 모든 원소가 ad-멱영이므로 [Engel 정리](engel-theorem.md)의 추상적 꼴로 $\mathfrak h$ 가 멱영이다.

## 켤레 정리

복소수 위의 유한차원 Lie 대수에서 두 Cartan 부분대수는 $\exp(\mathrm{ad}\thinspace x)$ ($x$ 는 ad-멱영) 꼴의 자기동형들이 생성하는 군의 원소로 서로 옮겨진다[^1]. 따라서 랭크는 Cartan 부분대수를 어떻게 고르든 같다. $\mathfrak{sl}(3)$ 에서 대각행렬 전체를 가역행렬 $P$ 로 켤레한 $P\mathfrak hP^{-1}$ 도 Cartan 부분대수이고, 모든 Cartan 부분대수가 이 꼴이다.

실수 위에서는 켤레 정리가 성립하지 않는다. $\mathfrak{sl}(2,\mathbb R)$ 에서 다음 두 행렬이 각각 생성하는 1차원 부분대수는 둘 다 Cartan 부분대수다.

$$
H=\begin{pmatrix}1&0\cr 0&-1\end{pmatrix},\thinspace
K=\begin{pmatrix}0&1\cr -1&0\end{pmatrix}
$$

$\mathrm{ad}\thinspace H$ 의 고윳값은 $0,\pm2$ 이고 $\mathrm{ad}\thinspace K$ 의 고윳값은 $0,\pm2i$ 다. 자기동형 $\varphi$ 가 $H$ 를 $cK$ 로 보내면 $\mathrm{ad}(cK)=\varphi\circ\mathrm{ad}\thinspace H\circ\varphi^{-1}$ 이므로 두 사상의 고윳값이 같아야 한다. 한쪽 고윳값은 실수이고 다른 쪽은 $\pm2ci$ 이므로 그런 자기동형은 없다[^2].

## 반단순인 경우

$\mathfrak g$ 가 복소 반단순이면 Cartan 부분대수 $\mathfrak h$ 는 다음 두 성질을 가진다[^1].

- $\mathfrak h$ 는 가환이고, 모든 $H\in\mathfrak h$ 의 $\mathrm{ad}\thinspace H$ 는 대각화 가능하다. 이 성질을 갖는 부분대수 가운데 극대인 것, 곧 **극대 토랄 부분대수(maximal toral subalgebra)** 와 Cartan 부분대수는 같다.
- Killing 형식을 $\mathfrak h$ 에 제한한 것이 비퇴화이고, 이것으로 $\mathfrak h$ 와 $\mathfrak h^\ast$ 가 동일시된다.

또 $\mathfrak g$ 는 다음 근공간 분해를 가지고 각 근공간은 1차원이다.

$$
\mathfrak g=\mathfrak h\oplus\bigoplus\mathfrak g_\alpha
$$

직합은 근 $\alpha\in\Phi$ 에 걸친다. 근공간끼리는 $[\mathfrak g_\alpha,\mathfrak g_\beta]\subset\mathfrak g_{\alpha+\beta}$ 를 만족한다. $\mathfrak{sl}(3)$ 에서 $[E_{12},E_{23}]=E_{13}$ 이고 근으로는 $(\varepsilon_1-\varepsilon_2)+(\varepsilon_2-\varepsilon_3)=\varepsilon_1-\varepsilon_3$ 이다.

근 전체 $\Phi$ 는 Killing 형식이 주는 내적으로 실수 벡터공간 안의 [근계](root-systems.md)를 이룬다. $\mathfrak{sl}(3)$ 의 근 여섯 개는 평면에서 정육각형의 꼭짓점을 가리키는 벡터다.

# 활용

- 근계의 정의에서 근계는 반단순 Lie 대수의 Cartan 부분대수에 대한 근 전체를 공리로 옮긴 것이다. 랭크가 근계가 놓인 공간의 차원이다.
- [최고무게 가군](highest-weight-modules.md)의 무게는 $\mathfrak h^\ast$ 의 원소이고, 무게공간 분해는 표현을 $\mathfrak h$ 의 공통 고유공간으로 나눈 것이다.
- [Weyl 군](weyl-groups.md)은 $\mathfrak h^\ast$ 에 근에 대한 반사로 작용한다. $\mathfrak{sl}(n)$ 에서는 대각성분의 순서를 바꾸는 대칭군 $S_n$ 이다.
- [Harish-Chandra 동형](harish-chandra-isomorphism.md)은 보편포락대수의 중심을 $\mathfrak h^\ast$ 위의 Weyl 군 불변 다항식으로 적는다.
- 콤팩트 [Lie 군](lie-groups.md)의 극대 [원환면](torus.md)의 Lie 대수를 복소화하면 복소화한 Lie 대수의 Cartan 부분대수다. $\mathrm{SU}(n)$ 에서 대각 유니터리 행렬의 군이 그 원환면이다.

[^1]: James E. Humphreys, *Introduction to Lie Algebras and Representation Theory*, Graduate Texts in Mathematics 9, Springer, 1972. 반단순인 경우의 근공간 분해는 8 절, 정칙 원소와 Cartan 부분대수는 15 절, 켤레 정리는 16 절이다.

[^2]: Anthony W. Knapp, *Lie Groups Beyond an Introduction*, 2nd ed., Progress in Mathematics 140, Birkhäuser, 2002. 실 반단순 Lie 대수의 Cartan 부분대수와 그 켤레류는 VI 장이다.

# 연관 문서

## 선수지식

- [Lie 대수](lie-algebras.md)
- [Engel 정리](engel-theorem.md)

## 더 알아보기

- [근계](root-systems.md)
- [Chevalley 기저](chevalley-basis.md)

#algebra #linear_algebra #group_theory
