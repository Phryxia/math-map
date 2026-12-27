# 세포 자동자

# 개요

**세포 자동자(cellular automaton)** 는 칸마다 유한한 상태를 두고, 모든 칸이 자기와 이웃 칸의 상태만 보고 같은 규칙으로 동시에 다음 상태를 정하는 계산 모형이다. 한 줄로 늘어선 칸에 $0$ 과 $1$ 을 적고 "두 이웃이 다르면 $1$, 같으면 $0$" 이라는 규칙을 매 단계 모든 칸에 쓰면, 한 칸만 $1$ 인 줄에서 삼각형 무늬가 자라난다. 규칙 하나를 바꾸면 무늬가 불규칙해지기도 하고, 어떤 규칙은 아무 프로그램이나 흉내 낼 수 있다.

세포 자동자는 이웃의 상태에서 다음 상태로 가는 유한한 표 하나로 정해지고, 줄 전체에 그 표를 동시에 쓰는 사상으로 다룬다. 처음 읽는 사람은 [계산 가능성](computability.md)의 Turing 기계를 먼저 본다.

# 직관

칸에 정수 번호를 붙이고 시각 $t$ 의 칸 $i$ 의 값을 $x\_i^t\in\lbrace 0,1\rbrace$ 라 한다. 규칙은 다음과 같다.

$$
x_i^{t+1}=x_{i-1}^t\oplus x_{i+1}^t
$$

$\oplus$ 는 $2$ 로 나눈 나머지의 덧셈, 곧 배타적 논리합이다. 칸 $0$ 만 $1$ 인 줄에서 시작하면 $1$ 인 칸은 $t=1$ 에서 $\pm 1$, $t=2$ 에서 $\pm 2$, $t=3$ 에서 $\pm 1,\pm 3$, $t=4$ 에서 $\pm 4$ 다.

아래 그림의 왼쪽은 이 규칙으로 $16$ 단계를 위에서 아래로 쌓은 것이다. 오른쪽은 $x\_i^{t+1}=x\_{i-1}^t\oplus(x\_i^t\vee x\_{i+1}^t)$ 라는 규칙을 같은 줄에서 시작해 쌓은 것이다. 왼쪽은 [Sierpiński 삼각형](sierpinski-triangle.md)의 무늬가 되풀이되고, 오른쪽은 왼쪽 가장자리를 빼면 규칙성이 보이지 않는다.

![한 칸만 검은 줄에서 시작해 16 단계를 위에서 아래로 쌓은 두 그림. 왼쪽 규칙 90 은 삼각형 안에 삼각형이 반복되는 무늬이고, 오른쪽 규칙 30 은 왼쪽 가장자리만 규칙적이고 나머지는 불규칙한 무늬다](figures/cellular-automata-rules-90-30.svg)

두 그림은 다음 값이 세 칸 $(x\_{i-1},x\_i,x\_{i+1})$ 만으로 정해진다는 점이 같다. 세 칸의 값은 $8$ 가지이므로 규칙은 $8$ 칸짜리 표 하나다.

# 정의

## 세포 자동자

$\mathcal A$ 를 유한 집합, $r$ 을 자연수라 하자. 함수 $\Phi:\mathcal A^{2r+1}\to\mathcal A$ 를 **국소 규칙(local rule)** 이라 하고 $r$ 을 반지름이라 한다. 국소 규칙에서 다음 사상 $F:\mathcal A^{\mathbb Z}\to\mathcal A^{\mathbb Z}$ 이 정해진다.

$$
F(x)\_i=\Phi(x_{i-r},\dots,x_{i+r})
$$

$F$ 를 **전역 사상(global map)** 이라 하고, 쌍 $(\mathcal A,\Phi)$ 를 1 차원 **세포 자동자** 라 한다. $\mathcal A^{\mathbb Z}$ 의 원소를 배치(configuration)라 한다. 직관 절의 두 규칙은 $\mathcal A=\lbrace 0,1\rbrace$, $r=1$ 이다.

칸을 $\mathbb Z^d$ 의 점으로 두고 이웃을 원점 근처의 유한 집합으로 정하면 $d$ 차원 세포 자동자가 같은 방식으로 정의된다.

## 기본 세포 자동자와 규칙 번호

$\mathcal A=\lbrace 0,1\rbrace$, $r=1$ 인 세포 자동자를 **기본 세포 자동자(elementary cellular automaton)** 라 한다. 국소 규칙이 $2^8=256$ 개이고, 다음 수를 그 규칙의 번호로 쓴다.

$$
N=\sum_{a,b,c\in\lbrace 0,1\rbrace}\Phi(a,b,c)\thinspace 2^{4a+2b+c}
$$

직관 절의 왼쪽 규칙 $\Phi(a,b,c)=a\oplus c$ 는 세 칸의 값 $abc$ 가 $111$, $110$, $101$, $100$, $011$, $010$, $001$, $000$ 일 때 값이 $0,1,0,1,1,0,1,0$ 이므로 이진수 $01011010$, 곧 규칙 $90$ 이다. 오른쪽 규칙은 $00011110$, 곧 규칙 $30$ 이다.

## Conway 의 생명 게임

$\mathbb Z^2$ 의 칸마다 $0$(죽음)과 $1$(삶)을 두고, 둘레 여덟 칸을 이웃으로 한다. 죽은 칸은 산 이웃이 정확히 $3$ 이면 살아나고, 산 칸은 산 이웃이 $2$ 나 $3$ 이면 살아 있고 그 밖에는 죽는다. 이 2 차원 세포 자동자를 **생명 게임(Game of Life)** 이라 한다.

가로로 산 칸 셋이 놓이면 다음 단계에 세로 셋이 되고, 그다음 단계에 다시 가로 셋이 된다. 산 칸 다섯으로 된 글라이더(glider)는 네 단계마다 같은 모양으로 돌아오면서 대각선으로 한 칸 옮겨 간다.

# 성질

## Curtis–Hedlund–Lyndon 정리

$\mathcal A^{\mathbb Z}$ 에 곱위상을 주고 $\sigma(x)\_i=x\_{i+1}$ 을 이동 사상이라 하자. 사상 $F:\mathcal A^{\mathbb Z}\to\mathcal A^{\mathbb Z}$ 가 세포 자동자의 전역 사상인 것은 $F$ 가 연속이고 $F\circ\sigma=\sigma\circ F$ 인 것과 동치다[^1].

모든 칸에 같은 규칙을 쓰므로 전역 사상은 이동과 바뀌어도 같고, 한 칸의 다음 값이 유한한 구간만 보므로 연속이다. 반대 방향은 $\mathcal A^{\mathbb Z}$ 의 콤팩트성으로 $F(x)\_0$ 이 $x$ 의 유한 구간으로 정해진다는 것에서 나온다. 유한 구간의 값으로 한 칸의 값을 정하고 그것을 모든 칸에 똑같이 적용하는 사상을 미끄럼 블록 부호(sliding block code)라 하며, 같은 정리가 [유한형 이동](shifts-of-finite-type.md) 사이의 미끄럼 블록 부호에서도 성립한다.

전역 사상이 전단사이면 역사상도 연속이고 이동과 바뀌므로, 역사상도 어떤 세포 자동자의 전역 사상이다. 이런 세포 자동자를 가역(reversible)이라 한다.

## 선형 규칙의 계산

규칙 $90$ 은 $\mathcal A=\mathbb F\_2$ 위에서 선형이다. 배치 $x$ 를 형식적인 Laurent 급수 $\sum\_i x\_iz^i$ 로 적으면 $F$ 는 $z+z^{-1}$ 을 곱하는 사상이다. 칸 $0$ 만 $1$ 인 배치에서 $t$ 단계 뒤의 배치는 다음과 같다.

$$
\left(z+z^{-1}\right)^t=\sum_{k=0}^{t}\binom tk z^{2k-t}
$$

계수를 $2$ 로 나눈 나머지만 남으므로 시각 $t$ 의 줄은 Pascal 삼각형의 $t$ 행의 홀짝이다. [Lucas 정리](lucas-theorem.md)에서 $t=2^m$ 이면 $\binom tk$ 가 홀수인 것은 $k=0,t$ 뿐이라, 줄에 $1$ 이 $\pm 2^m$ 두 칸만 남는다. 직관 절의 $t=4$ 줄이 그 예다.

## 에덴 동산 정리

어떤 배치의 전역 사상의 상도 아닌 배치를 에덴 동산(Garden of Eden)이라 한다. 두 배치가 유한 개의 칸에서만 다르면 둘을 거의 같다고 한다.

**에덴 동산 정리(Garden of Eden theorem)**. $\mathbb Z^d$ 위의 세포 자동자에서 전역 사상이 전사인 것은, 거의 같고 서로 다른 두 배치가 같은 상을 갖지 않는 것과 동치다[^2][^3]. 특히 단사인 전역 사상은 전사다.

생명 게임에서 산 칸이 하나뿐인 배치와 모든 칸이 죽은 배치는 거의 같고, 다음 단계에 둘 다 모든 칸이 죽은 배치가 된다. 그래서 생명 게임의 전역 사상은 전사가 아니고 에덴 동산이 있다.

## 판정 문제

1 차원 세포 자동자의 전역 사상이 단사인지, 전사인지는 국소 규칙에서 알고리즘으로 판정된다[^4]. 2 차원에서는 둘 다 결정 불가능하다[^5]. 2 차원의 증명은 [Wang 타일](wang-tiles.md)로 평면을 덮을 수 있는지 판정하는 문제를 이 문제로 바꾼다.

## 계산 보편성

규칙 $110$ 은 Turing 기계의 계산을 흉내 낼 수 있다[^6]. 흉내 내는 대상은 보편성이 알려진 순환 태그 시스템(cyclic tag system)이고, 그 프로그램과 입력은 무한히 되풀이되는 배경 무늬 위에 유한 개의 국소 무늬로 놓인다. 유한 구간만 칠하고 나머지를 비운 배치로는 이 구성이 되지 않는다[^8]. 계산은 줄 위를 움직이는 무늬들의 충돌로 진행된다. 생명 게임도 글라이더를 신호로 써서 논리 회로를 만들 수 있어 같은 성질을 갖는다[^7].

그래서 이런 세포 자동자의 장기 행동은 [정지 문제](halting-problem.md)만큼 어렵다. 생명 게임에서 유한 개의 산 칸으로 된 배치가 언젠가 모두 죽는지 판정하는 알고리즘은 없다.

# 활용

- 자기 복제의 모형. von Neumann 은 상태 $29$ 개인 2 차원 세포 자동자에서 자기 자신의 사본을 만드는 배치를 설계했다. 이것이 세포 자동자의 출발점이다.
- 의사난수. 규칙 $30$ 의 가운데 칸의 값 열은 통계 검정을 통과하는 비트열이어서 난수 생성에 쓰였다.
- 확률적 세포 자동자. 각 칸의 다음 상태를 이웃 상태에 따른 확률로 정하면, 1 차원에서 생존 문제가 [방향 있는 침투](directed-percolation.md)다.
- 유체와 교통의 모의. 격자 위 입자의 충돌 규칙을 국소 규칙으로 둔 격자 기체 자동자(lattice gas automaton)가 큰 규모에서 유체 방정식을 근사하고, 도로를 칸으로 나눈 Nagel–Schreckenberg 모형이 정체의 발생을 재현한다.

[^1]: G. A. Hedlund, "Endomorphisms and automorphisms of the shift dynamical system", *Mathematical Systems Theory* 3 (1969), 320–375.
[^2]: E. F. Moore, "Machine models of self-reproduction", *Proceedings of Symposia in Applied Mathematics* 14 (1962), 17–33.
[^3]: J. Myhill, "The converse of Moore's Garden-of-Eden theorem", *Proceedings of the American Mathematical Society* 14 (1963), 685–686.
[^4]: S. Amoroso, Y. N. Patt, "Decision procedures for surjectivity and injectivity of parallel maps for tessellation structures", *Journal of Computer and System Sciences* 6 (1972), 448–464.
[^5]: J. Kari, "Reversibility and surjectivity problems of cellular automata", *Journal of Computer and System Sciences* 48 (1994), 149–182.
[^6]: M. Cook, "Universality in elementary cellular automata", *Complex Systems* 15 (2004), 1–40.
[^7]: E. R. Berlekamp, J. H. Conway, R. K. Guy, *Winning Ways for Your Mathematical Plays*, Vol. 2, Academic Press, 1982, Ch. 25.
[^8]: Wikipedia, "Rule 110", https://en.wikipedia.org/wiki/Rule_110

# 연관 문서

## 선수지식

- [계산 가능성](computability.md)

## 더 알아보기

- [Langton 개미](langtons-ant.md)

#computation #combinatorics #topology
