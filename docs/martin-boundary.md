# Martin 경계

# 개요

**Martin 경계(Martin boundary)** 는 [Markov 연쇄](markov-chains.md)가 무한히 멀리 갈 때 다다를 수 있는 끝을 모은 집합으로, 양의 조화함수를 모두 적는 데 쓴다. 오른쪽으로 갈 확률이 $2/3$ 인 정수 위의 걷기는 결국 오른쪽 끝으로 가지만, [Doob h 변환](doob-h-transform.md)으로 왼쪽 끝으로 가도록 조건을 걸 수도 있다. 걷기가 갈 수 있는 끝이 몇 개이고 각 끝에 어떤 조화함수가 붙는지가 물음이다. Martin 경계는 출발점에 따라 방문 횟수가 어떻게 달라지는지를 먼 점에서 비교해 끝을 찾고, 양의 조화함수를 그 끝들 위의 측도로 적는다.

# 직관

정수 위에서 매 걸음 확률 $p=2/3$ 로 $1$ 오르고 $q=1/3$ 로 $1$ 내리는 걷기를 본다. 이 걷기는 원점으로 돌아올 확률이 $2q=2/3$ 이어서 원점을 평균 $1/(1-2/3)=3$ 번 방문하고, 결국 오른쪽으로 떠난다.

$x$ 에서 출발해 $y$ 를 방문하는 평균 횟수를 $G(x,y)$ 라 하자. $y\ge x$ 이면 $y$ 에 반드시 닿으므로 $G(x,y)=3$ 이다. $y\lt x$ 이면 $y$ 까지 내려갈 확률이 $(q/p)^{x-y}=2^{-(x-y)}$ 이므로 $G(x,y)=3\cdot 2^{-(x-y)}$ 이다.

$y$ 가 아주 멀 때 출발점 $x$ 와 원점의 방문 횟수 비 $G(x,y)/G(0,y)$ 를 본다. $y\to+\infty$ 이면 이 비는 $1$ 이다. $y\to-\infty$ 이면 비는 $2^{-(x-y)}/2^{y}=2^{-x}$ 이다. 두 극한 $h_+(x)=1$ 과 $h_-(x)=2^{-x}$ 는 모두 조화함수다.

$h_-$ 로 h 변환을 하면 오를 확률이 $\frac23\cdot\frac12=\frac13$ 로 바뀌어, 왼쪽 끝으로 가도록 조건을 건 걷기가 나온다.

이 걷기의 끝은 $+\infty$ 와 $-\infty$ 두 개이고, 양의 조화함수는 모두 $a+b\thinspace 2^{-x}$ ($a,b\ge 0$) 꼴이다. 먼 점에서 본 방문 횟수의 비로 끝을 찾는 이 방법이 Martin 경계다.

# 정의

## Green 함수

$P$ 가 셀 수 있는 집합 $S$ 위의 Markov 연쇄의 전이행렬이고, 모든 상태가 서로 오갈 수 있으며 연쇄가 일시적이라 하자. **Green 함수(Green function)** 는 $x$ 에서 출발해 $y$ 를 방문하는 평균 횟수다.

$$
G(x,y)=\sum_{n\ge 0}P^n(x,y)
$$

일시적이므로 $G(x,y)\lt\infty$ 이다. $(I-P)G(\cdot,y)$ 는 $y$ 에서 $1$, 나머지에서 $0$ 이므로, $G$ 는 $I-P$ 에 대한 [Green 함수](greens-function.md)다. 직관 절의 걷기에서 $G(x,y)$ 는 $3$ 또는 $3\cdot 2^{-(x-y)}$ 다.

## Martin 핵과 Martin 콤팩트화

기준점 $o\in S$ 를 정하고 다음을 **Martin 핵(Martin kernel)** 이라 한다.

$$
K(x,y)=\frac{G(x,y)}{G(o,y)}
$$

$y$ 를 함수 $K(\cdot,y)$ 와 동일시하고, 점별수렴으로 함수열 $K(\cdot,y_n)$ 이 수렴하는 $y_n$ 의 극한을 $S$ 에 더한 콤팩트 공간을 **Martin 콤팩트화(Martin compactification)** 라 한다. 더한 점 전체 $\mathcal M$ 이 **Martin 경계** 이고, $\xi\in\mathcal M$ 마다 극한 함수 $K(\cdot,\xi)$ 가 붙는다. 직관 절에서는 $o=0$ 이고 $\mathcal M=\lbrace +\infty,-\infty\rbrace$, $K(x,+\infty)=1$, $K(x,-\infty)=2^{-x}$ 이다.

## 극소 조화함수

$h(o)=1$ 인 양의 조화함수 $h$ 가, $g\le h$ 인 양의 조화함수 $g$ 는 모두 $h$ 의 상수배라는 성질을 가지면 **극소 조화함수(minimal harmonic function)** 라 한다. $K(\cdot,\xi)$ 가 극소인 $\xi$ 전체를 극소 Martin 경계(minimal Martin boundary)라 한다. 직관 절의 $1$ 과 $2^{-x}$ 는 극소다.

# 성질

## Martin 표현 정리

각 상태에서 갈 수 있는 상태가 유한 개이면 $K(\cdot,\xi)$ 는 조화함수다. $h(o)=1$ 인 양의 조화함수 $h$ 마다 극소 Martin 경계 위의 확률측도 $\mu$ 가 하나뿐으로 존재해 다음이 성립한다[^1][^2].

$$
h(x)=\int K(x,\xi)\thinspace\mu(d\xi)
$$

직관 절의 $a+b\thinspace 2^{-x}$ 는 $\mu$ 가 $+\infty$ 에 $a$, $-\infty$ 에 $b$ 를 준 경우다($a+b=1$).

## 경계로의 수렴

연쇄 $X_n$ 은 Martin 콤팩트화에서 거의 확실히 극소 Martin 경계의 한 점 $X_\infty$ 로 수렴한다. $o$ 에서 출발했을 때 $X_\infty$ 의 분포는 $h=1$ 을 표현하는 측도다. 직관 절에서는 $X_\infty=+\infty$ 가 확률 $1$ 이고, $1$ 을 표현하는 측도는 $+\infty$ 에 몰려 있다.

$K(\cdot,\xi)$ 로 Doob h 변환을 한 연쇄는 거의 확실히 $\xi$ 로 수렴한다. 그래서 h 변환은 연쇄가 경계의 점 $\xi$ 로 나간다는 조건을 극한으로 건 것이다.

## 유계 조화함수와 Poisson 경계

유계인 조화함수 $h$ 는 $X_\infty$ 의 유계 함수 $\varphi$ 로 $h(x)=\mathbb E_x\varphi(X_\infty)$ 와 같이 적힌다. Martin 경계에 $X_\infty$ 의 분포를 준 측도 공간을 [Poisson 경계](poisson-boundary.md)라 한다. 직관 절의 걷기는 $X_\infty$ 가 상수이므로 유계 조화함수가 상수뿐이고, $2^{-x}$ 는 유계가 아니다.

# 활용

- 원판의 [Brown 운동](brownian-motion.md). 단위 원판에서 경계에 닿으면 사라지는 Brown 운동의 Martin 경계는 단위원이고, 핵은 $\xi$ 가 원 위의 점일 때 다음 Poisson 핵이다.

$$
K(x,\xi)=\frac{1-\vert x\vert^2}{\vert x-\xi\vert^2}
$$

표현 정리는 원판의 양의 [조화함수](harmonic-functions.md)가 단위원 위의 양의 측도의 Poisson 적분이라는 Herglotz 정리(Herglotz theorem)다. Martin 은 이 경우를 일반 영역으로 넓히려고 이 경계를 도입했다[^1].
- 나무 위의 걷기. 꼭짓점마다 이웃이 $3$ 개인 나무에서 단순 무작위 걷기의 Martin 경계는 뿌리에서 무한히 뻗는 경로들, 곧 나무의 끝 전체다[^3].
- 군 위의 걷기. [쌍곡군](hyperbolic-groups.md) 위의 유한 받침 무작위 걷기의 Martin 경계는 쌍곡군의 Gromov 경계와 같다. Ancona 가 증명했다[^4].

[^1]: R. S. Martin, "Minimal positive harmonic functions", Transactions of the American Mathematical Society 49 (1941), 137–172.
[^2]: J. L. Doob, "Discrete potential theory and boundaries", Journal of Mathematics and Mechanics 8 (1959), 433–458.
[^3]: W. Woess, *Random Walks on Infinite Graphs and Groups*, Cambridge University Press (2000).
[^4]: A. Ancona, "Positive harmonic functions and hyperbolicity", Potential Theory: Surveys and Problems, Lecture Notes in Mathematics 1344 (1988), 1–23.

# 연관 문서

## 선수지식

- [Doob h 변환](doob-h-transform.md)

## 더 알아보기

- [Poisson 경계](poisson-boundary.md)

#probability #analysis #complex_analysis
