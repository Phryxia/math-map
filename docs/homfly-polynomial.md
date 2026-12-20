# HOMFLY 다항식

# 개요

**HOMFLY 다항식(HOMFLY polynomial)** 은 교차점 하나를 바꾸는 규칙 하나로 모든 방향 있는 링크에 두 변수 다항식을 주는 [매듭 불변량](knot-invariants.md)이다. 삼엽매듭이 풀린 매듭이나 그 거울상과 다른지 가리려면 그림을 아무리 움직여도 변하지 않는 값을 계산해야 한다. 교차점 하나에서 위아래를 바꾼 그림과 교차점을 없앤 그림의 값 사이에 일차 관계를 두면, 교차점을 하나씩 풀어 가며 값이 계산된다.

[Alexander 다항식](alexander-polynomial.md)과 [Jones 다항식](jones-polynomial.md)이 이 다항식의 변수에 값을 정해 넣은 것이다.

# 직관

방향 있는 링크 그림에서 교차점 하나만 다른 세 그림 $L_+$, $L_-$, $L_0$ 을 본다. $L_+$ 는 그 교차점이 양의 교차점이고, $L_-$ 는 위아래를 바꾼 것이며, $L_0$ 은 교차점을 없애고 방향에 맞게 두 가닥을 다시 이은 것이다. 이 셋의 값이 다음 관계를 만족하고 풀린 매듭의 값이 $1$ 이라고 놓는다.

$$
v^{-1}P(L_+)-v\thinspace P(L_-)=z\thinspace P(L_0)
$$

풀린 매듭에 꼬임을 하나 넣은 그림을 $L_+$ 로 보면 $L_-$ 도 풀린 매듭이고 $L_0$ 은 떨어진 두 원 $O\sqcup O$ 다. 따라서 두 원의 값은 다음 값이다.

$$
P(O\sqcup O)=\frac{v^{-1}-v}{z}
$$

양의 Hopf 링크 $H$ 의 교차점 하나를 바꾸면 두 원, 없애면 풀린 매듭이 되므로 $v^{-1}P(H)-v(v^{-1}-v)/z=z$ 이고 $P(H)=vz+(v-v^3)z^{-1}$ 이다. 오른손 삼엽매듭 $T$ 의 교차점 하나를 바꾸면 풀린 매듭, 없애면 $H$ 이므로 $v^{-1}P(T)-v=zP(H)$ 이다. 이를 풀면 다음 값이 나온다.

$$
P(T)=2v^2-v^4+v^2z^2
$$

# 정의

**HOMFLY 다항식** 은 방향 있는 링크 $L$ 에 [Laurent 다항식](laurent-polynomials.md) $P(L)\in\mathbb Z\lbrack v^{\pm1},z^{\pm1}\rbrack$ 을 주는 함수로, 같은 링크에는 같은 값을 주고 아래 두 조건을 만족하는 것이다[^1].

- 풀린 매듭 $O$ 에 대해 $P(O)=1$ 이다.
- 직관 절의 세 그림 $L_+$, $L_-$, $L_0$ 에 대해 $v^{-1}P(L_+)-v\thinspace P(L_-)=z\thinspace P(L_0)$ 이다. 이 관계를 **skein 관계(skein relation)** 라 한다.

이름은 독립적으로 이 불변량을 찾은 Hoste, Ocneanu, Millett, Freyd, Lickorish, Yetter 의 머리글자다. 같은 시기에 Przytycki 와 Traczyk 도 찾아 HOMFLYPT 다항식이라고도 한다. 문헌마다 변수를 다르게 쓰며, 이 문서는 $v$, $z$ 를 쓴다.

# 성질

## 존재와 유일성

Freyd 등의 논문에 따르면, 위 두 조건을 만족하는 링크 불변량이 하나 존재한다[^1].

유일성은 귀납법에서 나온다. 링크 그림의 교차점 몇 개를 바꾸면 풀린 링크가 되고, skein 관계로 $P(L_+)$ 를 $P(L_-)$ 와 교차점이 하나 적은 $P(L_0)$ 로 적을 수 있다. 교차점 수와 풀린 링크까지 바꿀 교차점 수에 대한 귀납법으로 값이 정해지고, 성분이 $k$ 개인 풀린 링크의 값은 $\bigl((v^{-1}-v)/z\bigr)^{k-1}$ 이다. 존재는 이 계산이 교차점을 고르는 순서와 그림의 선택에 의존하지 않음을 보이는 부분이다.

## Hecke 대수와 Ocneanu 대각합

[Iwahori–Hecke 대수](iwahori-hecke-algebras.md)의 이차 관계 $(T_i-q)(T_i+1)=0$ 은 $T_i-qT_i^{-1}=(q-1)\cdot 1$ 로 쓸 수 있다. [땋임군](braid-groups.md)의 $\sigma_i$ 를 $T_i$ 로 보내면 이 관계는 교차점 $\sigma_i$, 반대 교차점 $\sigma_i^{-1}$, 교차점을 없앤 땋임 사이의 일차 관계가 되어 skein 관계와 같은 꼴이다.

Ocneanu 는 모든 $n$ 의 Hecke 대수에 걸쳐 $\mathrm{tr}(ab)=\mathrm{tr}(ba)$ 와, $x$ 가 처음 $n$ 가닥의 원소일 때 $\mathrm{tr}(xT_n)=w\thinspace\mathrm{tr}(x)$ 를 만족하는 대각합 $\mathrm{tr}$ 를 만들었다. 링크를 닫은 땋임으로 나타내고 그 땋임의 상을 이 대각합에 넣은 값은, 땋임 가닥 수와 지수의 합으로 정규화하면 Markov 이동에서 변하지 않는다. 이 값이 HOMFLY 다항식이다[^2].

## 특수화

$v=t$, $z=t^{1/2}-t^{-1/2}$ 을 넣으면 skein 관계가 매듭 불변량 문서의 Jones 다항식의 skein 관계가 된다. $v=1$, $z=t^{1/2}-t^{-1/2}$ 을 넣으면 Conway 가 정규화한 Alexander 다항식의 skein 관계가 된다. 직관 절의 삼엽매듭에서는 $z^2=t-2+t^{-1}$ 이므로 Jones 다항식과 Alexander 다항식이 차례로 다음 두 값이다.

$$
\begin{gathered}
V(T)=2t^2-t^4+t^2(t-2+t^{-1})=t+t^3-t^4\cr
\Delta(T)=2-1+(t-2+t^{-1})=t-1+t^{-1}
\end{gathered}
$$

## 거울상

$L$ 의 거울상 $L^\ast$ 에서는 모든 교차점의 위아래가 바뀌므로 $L_+$ 와 $L_-$ 의 역할이 바뀐다. skein 관계에 $v\mapsto v^{-1}$, $z\mapsto -z$ 를 넣으면 바뀐 관계가 나오므로 다음 등식이 성립한다.

$$
P(L^\ast)(v,z)=P(L)(v^{-1},-z)
$$

오른손 삼엽매듭의 거울상은 $2v^{-2}-v^{-4}+v^{-2}z^2$ 이고 $P(T)$ 와 다르다. 따라서 삼엽매듭은 거울상과 다른 매듭이다.

## 땋임 지표의 하계

링크 $L$ 을 닫은 땋임으로 나타내는 데 필요한 가장 적은 가닥 수를 **땋임 지표(braid index)** $b(L)$ 이라 한다. $P(L)$ 에 나타나는 $v$ 의 최고 차수와 최저 차수의 차를 $\mathrm{span_v}P(L)$ 이라 하면 다음 부등식이 성립한다. 이것을 **Morton–Franks–Williams 부등식(Morton–Franks–Williams inequality)** 이라 한다[^3].

$$
b(L)\ge\frac12\thinspace\mathrm{span_v}P(L)+1
$$

삼엽매듭은 $v$ 의 차수가 $2$ 에서 $4$ 까지이므로 $b(T)\ge 2$ 이고, 두 가닥 땋임 $\sigma_1^3$ 을 닫은 것이므로 $b(T)=2$ 다.

## 구별하지 못하는 매듭

링크 그림에서 원 하나가 네 점에서 만나는 부분을 잘라 반 바퀴 돌려 다시 붙이는 조작을 돌연변이(mutation)라 한다. 돌연변이는 HOMFLY 다항식을 바꾸지 않는다. Conway 매듭과 Kinoshita–Terasaka 매듭은 서로의 돌연변이이고 다른 매듭이지만 HOMFLY 다항식이 같다.

# 활용

- 땋임 지표의 계산. Morton–Franks–Williams 부등식의 하계가 닫은 땋임으로 얻은 상계와 같으면 땋임 지표가 정해진다. 교차점이 적은 매듭 대부분의 땋임 지표를 이렇게 계산한다.
- [양자군](quantum-groups.md). $U_q(\mathfrak{sl}(N))$ 의 기본 표현에서 [Reshetikhin–Turaev 불변량](reshetikhin-turaev.md)으로 얻는 링크 불변량은 HOMFLY 다항식에 $N$ 에 따른 값을 넣은 한 변수 다항식이다. $N=2$ 가 Jones 다항식이다.
- [Khovanov 호몰로지](khovanov-homology.md). Jones 다항식을 [Euler 지표](euler-characteristic.md)로 갖는 호몰로지를 $\mathfrak{sl}(N)$ 과 HOMFLY 다항식으로 넓힌 Khovanov–Rozansky 호몰로지가 있다.

[^1]: P. Freyd, D. Yetter, J. Hoste, W. B. R. Lickorish, K. Millett, A. Ocneanu, *A new polynomial invariant of knots and links*, Bull. Amer. Math. Soc. **12** (1985), 239–246.

[^2]: V. F. R. Jones, *Hecke algebra representations of braid groups and link polynomials*, Ann. of Math. **126** (1987), 335–388.

[^3]: H. R. Morton, *Seifert circles and knot polynomials*, Math. Proc. Cambridge Philos. Soc. **99** (1986), 107–109. J. Franks, R. F. Williams, *Braids and the Jones polynomial*, Trans. Amer. Math. Soc. **303** (1987), 97–108.

# 연관 문서

## 선수지식

- [매듭 불변량](knot-invariants.md)
- [Iwahori–Hecke 대수](iwahori-hecke-algebras.md)

## 더 알아보기

아직 연결한 문서가 없다.

#topology #algebra #algebraic_topology #combinatorics
