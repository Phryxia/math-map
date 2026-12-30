# Presburger 산술

# 개요

**Presburger 산술(Presburger arithmetic)** 은 자연수에 대해 덧셈만 쓰고 곱셈은 쓰지 않는 1차 이론이다. "모든 자연수는 짝수거나 홀수다" 나 " $3$ 으로 나눈 나머지가 $1$ 인 수에 $5$ 를 더하면 나머지가 $0$ 이다" 처럼 덧셈만으로 적히는 문장이 참인지 묻는다고 하자. 곱셈까지 쓰는 [Peano 산술](peano-axioms.md)에서는 [Gödel 불완전성 정리](godel-incompleteness.md) 때문에 참인 문장을 모두 증명하는 공리계도, 참거짓을 가리는 알고리즘도 없다. 곱셈을 빼면 사정이 바뀌어, Presburger 산술의 문장은 참거짓을 기계적으로 가릴 수 있다. 그 방법은 한정사를 하나씩 없애 변수 없는 계산으로 바꾸는 것이다.

# 직관

"모든 $x$ 에 대해 $x=y+y$ 이거나 $x=y+y+1$ 인 $y$ 가 있다" 는 한정사가 두 개인 문장이다. 안쪽의 $\exists y\thinspace(x=y+y)$ 는 " $x$ 가 짝수다" 라는 뜻이다. 이것을 " $x$ 를 $2$ 로 나눈 나머지가 $0$ 이다" 라는 한정사 없는 조건으로 바꾸면, 바깥 문장은 "모든 $x$ 에 대해 $x$ 를 $2$ 로 나눈 나머지는 $0$ 이거나 $1$ 이다" 가 되고, 이것은 나머지 계산으로 바로 확인된다.

덧셈과 상수만으로 만든 식은 $x$ 의 일차식이다. 일차식의 등식과 부등식에 존재 한정사를 붙이면 결과는 다시 일차식의 등식과 부등식, 그리고 "어떤 상수로 나누어떨어진다" 는 조건으로 적힌다. 곱셈 $x\cdot y$ 가 있으면 이렇게 줄어들지 않는다.

# 정의

## 언어와 공리

언어는 상수 $0$, $1$, 이항 함수 기호 $+$, 등호다. Presburger 산술의 공리는 다음 네 식의 전칭 닫힘과 귀납 공리꼴이다[^1].

$$
\begin{aligned}
&\lnot(0=x+1)\cr
&x+1=y+1\to x=y\cr
&x+0=x\cr
&x+(y+1)=(x+y)+1
\end{aligned}
$$

귀납 공리꼴은 자유 변수 $x$ 를 가진 논리식 $\varphi(x)$ 마다 다음을 공리로 둔다.

$$
\bigl(\varphi(0)\land\forall x\thinspace(\varphi(x)\to\varphi(x+1))\bigr)\to\forall x\thinspace\varphi(x)
$$

첫 공리는 $1$ 을 더해 $0$ 이 되는 수가 없다는 것, 곧 음수가 없다는 것이다[^1]. 이 공리계는 Peano 산술의 공리에서 곱셈 기호와 곱셈의 재귀 등식을 뺀 꼴이다. 귀납 공리꼴은 유한 개의 공리로 바꿀 수 없다[^1]. 이 공리계에서 증명되는 문장은 표준 모형 $(\mathbb N,0,1,+)$ 에서 참인 문장과 같고, 그래서 Presburger 산술을 이 구조의 이론 $\mathrm{Th}(\mathbb N,0,1,+)$ 로 정의하기도 한다[^2].

## 덧셈으로 정의되는 관계

곱셈 기호는 없지만 상수 배는 덧셈을 되풀이해 적는다. $3x$ 는 $x+x+x$ 의 줄임이다. 순서와 상수에 의한 나누어떨어짐도 정의된다.

$$
x\lt y\iff\exists z\thinspace(x+z+1=y),\qquad 2\mid x\iff\exists y\thinspace(x=y+y)
$$

같은 방법으로 상수 $c\gt 0$ 마다 $c\mid x\iff\exists y\thinspace(x=cy)$ 다. 그러나 두 변수 사이의 나누어떨어짐 $x\mid y$ 나 " $x$ 는 소수다" 는 적을 수 없다[^1].

# 성질

## 완전성과 결정 가능성

Presburger 산술은 무모순이고 완전하며 결정 가능하다. Presburger 가 1929 년에 증명했다[^1]. 완전하다는 것은 모든 문장 $\varphi$ 에 대해 $\varphi$ 나 $\lnot\varphi$ 가운데 하나가 증명된다는 뜻이고, 결정 가능하다는 것은 문장을 받아 증명되는지를 판정하는 알고리즘이 있다는 뜻이다.

[Gödel 불완전성 정리](godel-incompleteness.md)는 곱셈까지 갖춘 산술에 걸리므로 이것과 어긋나지 않는다.

## 한정사 소거

$\mathrm{Th}(\mathbb N,0,1,+)$ 그대로는 [모형론](model-theory.md)의 한정사 소거(quantifier elimination)를 갖지 않는다. 짝수라는 성질 $\exists y\thinspace(x=y+y)$ 는 일차 등식과 부등식만으로 적히지 않기 때문이다[^2]. 상수 $c\gt 0$ 마다 나누어떨어짐 술어 $c\mid\cdot$ 를 언어에 더하면 한정사 소거가 된다. Presburger 가 이렇게 확장해 결정 가능성을 보였다[^2].

예를 들어 직관 절의 문장은 이 확장된 언어에서 다음과 같이 바뀐다.

$$
\forall x\thinspace\exists y\thinspace(x=y+y\lor x=y+y+1)\iff\forall x\thinspace(2\mid x\lor 2\mid x+1)
$$

$x$ 를 $2$ 로 나눈 나머지는 $0$ 이거나 $1$ 이므로 오른쪽은 참이다. 결정 절차는 이렇게 가장 안쪽 한정사부터 하나씩 없애, 끝에 변수 없는 식만 남으면 그 참거짓을 계산한다.

## 정의 가능한 집합

벡터 $b\in\mathbb N^d$ 와 유한 집합 $P=\lbrace p_1,\dots,p_n\rbrace\subseteq\mathbb N^d$ 에 대해 다음 집합을 **선형 집합(linear set)** 이라 하고, 선형 집합의 유한 합집합을 **반선형 집합(semilinear set)** 이라 한다[^2].

$$
L(b,P)=\lbrace b+\lambda_1p_1+\cdots+\lambda_np_n:\lambda_i\in\mathbb N\rbrace
$$

짝수 전체는 $L(0,\lbrace 2\rbrace)$ 이고, $1$ 과 $3$ 이상의 수 전체는 $L(1,\varnothing)\cup L(3,\lbrace 1\rbrace)$ 이다. Ginsburg 와 Spanier 는 Presburger 산술로 정의되는 자연수 튜플의 집합이 정확히 반선형 집합임을 보였다[^1][^2]. 자연수의 무한 반선형 집합은 주기가 $0$ 이 아닌 선형 집합을 하나 담으므로, 어떤 $b$ 와 $p\gt 0$ 에 대해 $b,b+p,b+2p,\dots$ 를 모두 담는다. 제곱수 전체 $\lbrace 0,1,4,9,\dots\rbrace$ 는 이웃한 원소의 차가 끝없이 커져 그런 등차수열을 담지 못하므로 반선형 집합이 아니고, 따라서 Presburger 산술로 정의되지 않는다.

## 계산 복잡도

결정 가능하지만 판정은 매우 비싸다. Fischer 와 Rabin 은 1974 년에 어떤 판정 알고리즘이든 최악의 경우 비결정적 이중 지수 시간이 걸린다는 하한을 보였다[^2]. Oppen 은 1978 년에 삼중 지수의 상한을 가진 판정 절차를 냈다[^1].

# 활용

- 자동 증명. 증명 보조기 Rocq 와 Lean 에는 Presburger 산술의 목표를 푸는 omega 전술이 있고, Isabelle 에는 검증된 한정사 소거 절차가 있다[^1].
- 프로그램 검증. 배열 첨자나 반복 횟수처럼 덧셈과 상수 배만 쓰는 조건은 Presburger 산술의 문장이 되므로, 검증기가 결정 절차로 판정한다[^1].
- 불완전성의 경계. 곱셈을 더하는 순간 Gödel 불완전성 정리가 걸리고, 곱셈을 빼면 완전하다. 이 대비가 불완전성 정리의 가정이 어디서 쓰이는지를 보여 준다.

[^1]: https://en.wikipedia.org/wiki/Presburger_arithmetic . M. Presburger, "Über die Vollständigkeit eines gewissen Systems der Arithmetik ganzer Zahlen", *Comptes Rendus du I congrès de Mathématiciens des Pays Slaves*, Warsaw (1929) 를 원전으로 든다.
[^2]: C. Haase, "A Survival Guide to Presburger Arithmetic", *ACM SIGLOG News*, https://www.cs.ox.ac.uk/people/christoph.haase/home/publication/haa-18/haa-18.pdf

# 연관 문서

## 선수지식

- [Peano 공리](peano-axioms.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #number_theory #computation
