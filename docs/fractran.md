# FRACTRAN

# 개요

**FRACTRAN** 은 분수의 목록 하나를 프로그램으로 보고, 정수 하나에 목록의 분수를 차례로 곱해 보며 계산하는 Conway 의 계산 모형이다. 목록이 $3/2$ 하나뿐이고 입력이 $2^3\cdot 3^4=648$ 이면, $2$ 로 나누어떨어지는 동안 $3/2$ 를 곱해 $3^7=2187$ 에서 멈춘다. 이 실행은 지수 $3$ 과 $4$ 를 더한 것이다.

소인수의 지수를 변수로, 분수의 순서를 명령의 순서로 읽으면 이런 목록 하나로 [정지 문제](halting-problem.md)를 판정할 수 없는 모든 계산을 적을 수 있다. 그 결과 [Collatz 추측](collatz-conjecture.md)을 일반화한 함수의 궤도가 $1$ 에 닿는지도 판정할 수 없다.

# 직관

$648=2^3\cdot 3^4$ 에 $3/2$ 를 곱하면 $2^2\cdot 3^5$ 이다. $2$ 의 지수가 $1$ 줄고 $3$ 의 지수가 $1$ 늘었다. 이것을 세 번 하면 $2$ 의 지수가 $0$ 이 되고, 그때 $3/2$ 를 곱하면 정수가 아니므로 멈춘다.

정수를 소인수분해한 지수 하나하나를 변수로 본다. 분수를 곱하면 분모에 있는 소수의 지수가 줄고 분자에 있는 소수의 지수가 는다. 분모의 소수의 지수가 모자라면 곱이 정수가 아니어서 그 분수를 쓰지 못하고 목록의 다음 분수로 넘어간다. 그래서 어떤 지수가 $0$ 인지를 보고 다음 동작을 고르는 조건문이 생긴다.

# 정의

**FRACTRAN 프로그램** 은 양의 유리수의 유한 목록 $q\_1,\dots,q\_k$ 다. 양의 정수 $n$ 에서 시작해, $nq\_i$ 가 정수인 가장 작은 $i$ 를 찾아 $n$ 을 $nq\_i$ 로 바꾸는 일을 되풀이한다. 그런 $i$ 가 없으면 멈추고, 그때의 $n$ 이 출력이다.

개요의 프로그램 $(3/2)$ 은 $2^a3^b$ 에서 시작하면 $3^{a+b}$ 에서 멈춘다.

# 성질

## 프로그램과 일반화된 Collatz 함수

FRACTRAN 프로그램의 한 단계는 일반화된 Collatz 함수다. 분모들의 최소공배수를 $d$ 라 하면, $nq\_i$ 가 정수인지는 $n$ 을 $d$ 로 나눈 나머지로 정해진다. 그러므로 나머지 $r$ 마다 곱할 분수 $c\_r$ 이 하나 정해지고, 한 단계는 $n\mapsto c\_rn$ 이다.

## 보편성

모든 [레지스터 기계](register-machines.md)는 FRACTRAN 프로그램으로 옮길 수 있다.[^1] 레지스터 $j$ 의 값을 소수 $p\_j$ 의 지수로, 기계의 상태를 다른 소수의 지수로 둔다. 레지스터를 $1$ 늘리는 명령은 분자에 $p\_j$ 를 곱하고, 레지스터를 $1$ 줄이거나 $0$ 이면 건너뛰는 명령은 분모의 $p\_j$ 와 목록의 순서로 적는다.

레지스터 기계는 Turing 기계(Turing machine)와 같은 함수를 계산하므로, 주어진 프로그램과 입력에서 실행이 멈추는지를 판정하는 알고리즘은 존재하지 않는다. 앞 절의 대응으로 일반화된 Collatz 함수의 궤도에 대한 같은 질문도 판정할 수 없다.[^2]

## PRIMEGAME

다음 열네 개의 분수로 된 프로그램을 $2$ 에서 시작하면, 실행 중에 나오는 $2$ 의 거듭제곱이 차례로 $2^2,2^3,2^5,2^7,2^{11},\dots$ 이고 지수가 소수를 크기순으로 빠짐없이 나열한다.[^1] Conway 는 이것을 PRIMEGAME 이라 불렀다.

$$
\begin{aligned}
&\frac{17}{91},\thinspace\frac{78}{85},\thinspace\frac{19}{51},\thinspace\frac{23}{38},\thinspace\frac{29}{33},\thinspace\frac{77}{29},\thinspace\frac{95}{23},\cr
&\frac{77}{19},\thinspace\frac{1}{17},\thinspace\frac{11}{13},\thinspace\frac{13}{11},\thinspace\frac{15}{2},\thinspace\frac{1}{7},\thinspace\frac{55}{1}
\end{aligned}
$$

$2$ 에서 $2^2$ 까지 $19$ 단계, $2^3$ 까지 $69$ 단계가 걸린다. 프로그램은 $n$ 마다 $n$ 보다 작은 수로 나누어 보는 소수 판정을 레지스터 기계로 적은 것이다.

# 활용

- 결정 불가능성의 증명. [Collatz 추측](collatz-conjecture.md) 문서의 일반화된 Collatz 함수에 대한 Conway 의 결정 불가능성 정리는 위 대응으로 증명된다.[^2]
- 계산 모형의 예. 변수, 조건문, 반복을 모두 분수의 곱셈과 정수 판정으로 바꿀 수 있다는 것을 보이는 가장 작은 꼴의 보편 모형으로 쓰인다.

[^1]: J. H. Conway, "FRACTRAN: a simple universal programming language for arithmetic", in T. M. Cover, B. Gopinath (eds.), *Open Problems in Communication and Computation*, Springer, 1987, 4–26.
[^2]: J. H. Conway, "Unpredictable iterations", *Proceedings of the 1972 Number Theory Conference*, University of Colorado, Boulder, 1972, 49–52.

# 연관 문서

## 선수지식

- [Collatz 추측](collatz-conjecture.md)
- [정지 문제](halting-problem.md)
- [레지스터 기계](register-machines.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #number_theory #logic
