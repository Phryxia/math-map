# 평면 곡선 특이점

# 개요

**평면 곡선 특이점(plane curve singularity)** 은 다항식 $f(x,y)=0$ 이 정하는 곡선에서 곡선이 매끄럽지 않은 점이다. 실수 평면에 그리면 $y^2=x^3$ 과 $y^2=x^5$ 는 둘 다 원점에서 뾰족하게 꺾여 같은 모양으로 보인다. 그러나 두 곡선을 복소수 위에서 원점 둘레의 작은 구로 자르면 서로 다른 매듭이 나온다.

두 특이점이 같은 꼴인지는 $y$ 를 $x$ 의 분수 지수 급수로 푼 전개에서 몇 개의 지수만 읽으면 정해진다.

# 직관

$y^2=x^3$ 을 $y$ 에 대해 풀면 $y=\pm x^{3/2}$ 이고, $y^2=x^5$ 를 풀면 $y=\pm x^{5/2}$ 다. 실수 그림에서는 둘 다 원점에서 $x$ 축에 접하며 위아래로 갈라지는 뾰족점이다. 그림으로는 둘을 가를 수 없다.

복소수 위에서 원점을 중심으로 반지름 $\varepsilon$ 인 구 $S^3$ 을 잡고, 이 구와 곡선의 교집합을 본다. $x$ 가 원점 둘레의 원을 한 바퀴 돌면 두 값 $\pm x^{3/2}$ 이 서로 바뀌고, 두 바퀴를 돌아야 처음 값으로 돌아온다. 그동안 $y$ 는 원점 둘레를 세 바퀴 돈다. 그래서 $y^2=x^3$ 의 교집합은 $x$ 쪽으로 $2$ 번, $y$ 쪽으로 $3$ 번 감는 [원환면 매듭](torus-knots.md) $T_{2,3}$, 곧 삼엽매듭이다.

$y^2=x^5$ 에서는 같은 계산으로 $T_{2,5}$ 가 나오고, 두 매듭은 [Alexander 다항식](alexander-polynomial.md)이 달라 서로 다르다.

방정식을 조금 바꾼 $y^2=x^3+x^4$ 는 다음 꼴로 풀린다.

$$
y=\pm x^{3/2}(1+x)^{1/2}=\pm\left(x^{3/2}+\frac12 x^{5/2}+\cdots\right)
$$

뒤의 $x^{5/2}$ 항은 매듭을 바꾸지 않고, 교집합은 다시 삼엽매듭이다. 매듭은 전개의 첫 분수 지수 $3/2$ 로 정해진다.

# 정의

## 특이점과 중복도

곡선 $C=\lbrace f=0\rbrace$ 위의 점 $P$ 에서 $f$ 와 두 편미분이 모두 $0$ 이면 $P$ 를 **특이점(singular point)** 이라 한다. $P$ 를 원점으로 옮겨 $f$ 를 동차 부분의 합으로 적을 때, $0$ 이 아닌 가장 낮은 동차 부분의 차수 $m$ 을 $P$ 의 **중복도(multiplicity)** 라 한다. 특이점은 중복도가 $2$ 이상인 점이다.

$y^2-x^3$ 과 $y^2-x^5$ 는 가장 낮은 부분이 $y^2$ 이므로 원점의 중복도가 $2$ 다. 마디 $y^2=x^2+x^3$ 도 가장 낮은 부분이 $y^2-x^2$ 이라 중복도가 $2$ 다.

## 가지 분해

$f$ 를 원점에서 수렴하는 멱급수의 환 안에서 기약 인수로 나눈 것의 각 인수가 정하는 곡선 조각을 **가지(branch)** 라 한다. 마디 $y^2=x^2+x^3$ 은 원점에서 $y=\pm x\sqrt{1+x}$ 두 가지로 갈라지고, $y^2=x^3$ 은 한 가지다.

## Puiseux 특성

중복도 $n$ 인 가지는 $x$ 축 방향을 잘 고르면 다음 꼴로 매개화된다. 이것을 Puiseux 매개화(Puiseux parametrization)라 한다.

$$
\begin{gathered}
x=t^n\cr
y=\sum a_it^i
\end{gathered}
$$

합은 $i\ge n$ 에 걸친다. [Puiseux 급수](puiseux-series.md)로는 $y$ 가 $x^{1/n}$ 의 급수라는 뜻이다. 지수 $i$ 를 작은 쪽부터 보며 분모가 줄어드는 지수를 고른다. $\beta_0=n$, $e_0=n$ 으로 두고, $a_i\ne 0$ 이고 $e_{k-1}$ 로 나누어지지 않는 가장 작은 $i$ 를 $\beta_k$, $e_k=\gcd(e_{k-1},\beta_k)$ 로 정한다. $e_g=1$ 이 되면 멈춘다. 순서쌍 $(\beta_0;\beta_1,\dots,\beta_g)$ 를 그 가지의 **Puiseux 특성(Puiseux characteristic)** 이라 한다.

직관 절의 $y^2=x^3$ 은 $x=t^2$, $y=t^3$ 이므로 특성이 $(2;3)$ 이고, $y^2=x^3+x^4$ 도 $y=t^3+t^5/2+\cdots$ 에서 $\beta_1=3$ 이므로 $(2;3)$ 이다. $y^2=x^5$ 는 $(2;5)$ 다.

# 성질

## Zariski 정리

Zariski 정리(Zariski's theorem)에 따르면, 복소 평면 곡선의 두 기약 가지가 원점 근방에서 위상적으로 같은 꼴일 필요충분조건은 두 가지의 Puiseux 특성이 같다는 것이다[^1]. 여기서 같은 꼴이란 원점 근방의 위상동형이 한 가지를 다른 가지로 보낸다는 뜻이다.

위상 꼴은 구 $S^3$ 과 가지의 교집합인 매듭으로 판정된다. 특성이 $(n;\beta_1)$ 인 가지의 매듭은 원환면 매듭 $T_{n,\beta_1}$ 이고, 특성이 길어지면 원환면 매듭을 다시 감은 반복 원환면 매듭(iterated torus knot)이 나온다[^2]. $x=t^4$, $y=t^6+t^7$ 의 특성은 $(4;6,7)$ 이고, 매듭은 삼엽매듭을 한 번 더 감은 것이다.

## 부풀림과 δ 불변량

특이점 $P$ 를 [부풀림](blow-ups.md)으로 풀 때 거치는 점들의 중복도를 $m_1,m_2,\dots$ 라 하면 다음 수를 $P$ 의 **δ 불변량(delta invariant)** 이라 한다.

$$
\delta_P=\sum\frac{m_j(m_j-1)}{2}
$$

합은 거치는 점 전체에 걸친다. 뾰족점 $y^2=x^3$ 은 한 번 부풀리면 매끄러워지므로 $\delta=1$ 이다. 마디도 $\delta=1$ 이다. $y^2=x^5$ 는 한 번 부풀리면 $y^2=x^3$ 의 뾰족점이 되므로 $\delta=1+1=2$ 다.

## Milnor 수

특이점의 **Milnor 수(Milnor number)** $\mu$ 는 $\mathbb C\lbrack\lbrack x,y\rbrack\rbrack$ 를 두 편미분이 생성하는 아이디얼로 나눈 몫의 $\mathbb C$ 위 차원이다. 가지가 $r$ 개이면 다음 등식이 성립한다[^3].

$$
\mu=2\delta-r+1
$$

$y^2=x^3$ 은 편미분 $2y$, $3x^2$ 로 나눈 몫의 기저가 $1,x$ 라 $\mu=2$ 이고, $2\cdot 1-1+1=2$ 와 맞는다. 마디는 $\mu=2\cdot 1-2+1=1$ 이다. 서로소인 $p$, $q$ 에 대해 $y^q=x^p$ 의 Milnor 수는 $(p-1)(q-1)$ 이고, 이 값은 원환면 매듭 $T_{p,q}$ 의 종수의 두 배다.

# 활용

- 곡선의 종수. 차수 $d$ 인 기약 평면 곡선의 정규화의 종수는 $(d-1)(d-2)/2$ 에서 특이점마다 $\delta_P$ 를 모두 뺀 값이다. 사영평면의 뾰족점 삼차곡선 $y^2z=x^3$ 은 $1-1=0$ 이라 사영직선과 쌍유리 동치이고, 실제로 $(t^2,t^3)$ 으로 매개화된다.
- 매듭 이론. 특이점에서 나오는 매듭은 반복 원환면 매듭이고, [Milnor 올화](milnor-fibration.md)의 올은 그 매듭이 경계가 되는 곡면이다. 원환면 매듭의 Alexander 다항식이 Milnor 올화의 모노드로미(monodromy)의 특성다항식으로 계산된다.
- 특이점 풀기. 곡면 위의 곡선을 부풀림으로 풀 때 몇 번 부풀려야 하는지가 Puiseux 특성으로 정해진다.

[^1]: O. Zariski, "On the topology of algebroid singularities", American Journal of Mathematics 54 (1932), 453–465.

[^2]: K. Brauner, "Zur Geometrie der Funktionen zweier komplexer Veränderlichen", Abhandlungen aus dem Mathematischen Seminar der Universität Hamburg 6 (1928), 1–55.

[^3]: J. Milnor, *Singular Points of Complex Hypersurfaces*, Annals of Mathematics Studies 61, Princeton University Press, 1968, Theorem 10.5.

# 연관 문서

## 선수지식

- [Puiseux 급수](puiseux-series.md)
- [부풀림](blow-ups.md)

## 더 알아보기

- [Milnor 올화](milnor-fibration.md)

#algebra #complex_analysis #topology
