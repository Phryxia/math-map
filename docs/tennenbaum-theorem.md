# Tennenbaum 정리

# 개요

**Tennenbaum 정리(Tennenbaum's theorem)** 는 [Peano 공리](peano-axioms.md)로 이루어진 1차 이론, 곧 Peano 산술(Peano arithmetic, PA)의 가산 비표준 모형에서 덧셈도 곱셈도 계산 가능하지 않다는 정리다. 콤팩트성 정리(compactness theorem)로 PA 를 만족하면서 모든 자연수보다 큰 원소를 가진 가산 모형을 만들 수 있다. 이 모형의 원소에 자연수로 번호를 매기면 덧셈과 곱셈은 자연수 위의 함수가 되고, 그 함수를 계산하는 프로그램이 있는지 물을 수 있다. 정리는 어떤 번호 매김을 골라도 그런 프로그램이 없다고 답한다. 그래서 표준 모형과 동형이 아닌 PA 의 모형은 존재는 하지만 컴퓨터로 다룰 수 있는 꼴로 적을 수 없다.

# 직관

표준 모형 $(\mathbb N,+,\cdot)$ 에서는 덧셈과 곱셈을 프로그램으로 계산한다. 비표준 모형 $M$ 에는 모든 표준 자연수보다 큰 원소가 있다. $M$ 의 원소 $a$ 를 하나 잡고, $n$ 번째 소수 $p_n$ 이 $M$ 안에서 $a$ 를 나누는 표준 자연수 $n$ 을 모은다.

$$
\lbrace n\in\mathbb N:M\models p_n\mid a\rbrace
$$

이 집합을 $a$ 가 부호화하는 집합이라 하자. 표준 모형의 원소는 소인수가 유한 개이므로 유한집합만 부호화한다. 비표준 원소는 소수를 무한히 많이 나눌 수 있으므로 무한집합도 부호화한다. 비표준 모형에서는 계산 가능하지 않은 집합을 부호화하는 원소가 반드시 생긴다.

덧셈이 계산 가능하다고 해 보자. 표준 자연수 $n$ 이 주어지면 $1$ 을 $p_n$ 번 더해 $M$ 안의 원소 $p_n$ 을 얻는다. 그다음 $M$ 의 원소 $y$ 와 $p_n$ 보다 작은 $r$ 을 차례로 시험해, $y$ 를 $p_n$ 번 더하고 $r$ 을 더한 값이 $a$ 가 되는 쌍을 찾는다. PA 에서는 나눗셈 정리가 성립하므로 이 찾기는 반드시 끝나고 $r$ 이 하나로 정해진다. $r=0$ 이면 $n$ 이 집합에 든다. 그러면 계산 가능하지 않은 집합이 계산 가능해지므로 모순이다.

# 정의

## 계산 가능한 구조

구조 $M=(M,+,\cdot,0,1,\lt)$ 가 **계산 가능(recursive)** 하다는 것은, 전단사 $f\colon\mathbb N\to M$ 이 있어 $f$ 로 자연수 위에 옮긴 덧셈, 곱셈, 순서가 모두 [계산 가능성](computability.md)의 뜻에서 계산 가능하다는 뜻이다.[^2] 옮긴 연산이 자연수의 보통 연산과 같을 필요는 없다. 표준 모형은 항등 사상으로 계산 가능하다. 전단사가 있어야 하므로 계산 가능한 구조는 가산이다.

## 비표준 모형

PA 의 모형 $M$ 이 표준 모형 $\mathbb N$ 과 동형이 아니면 **비표준(nonstandard)** 이라 한다. $M$ 은 $0,1,1+1,\dots$ 이 이루는 표준 부분을 처음 부분으로 갖고, 그 뒤에 모든 표준 자연수보다 큰 원소를 갖는다. Peano 공리 문서의 비표준 모형 절이 콤팩트성 정리로 이런 모형을 만들고, [Löwenheim–Skolem 정리](lowenheim-skolem.md)로 가산인 것을 고를 수 있다.

## 재귀적으로 분리할 수 없는 집합

서로소인 재귀적 열거 가능(recursively enumerable) 집합 $A,B\subseteq\mathbb N$ 에 대해, $A\subseteq C$ 이고 $B\cap C=\varnothing$ 인 계산 가능 집합 $C$ 가 없으면 $A,B$ 를 **재귀적으로 분리할 수 없다(recursively inseparable)** 고 한다.[^2]

$e$ 번 프로그램을 입력 $e$ 에 돌린 값을 $\varphi_e(e)$ 로 쓰고, $A=\lbrace e:\varphi_e(e)=0\rbrace$, $B=\lbrace e:\varphi_e(e)=1\rbrace$ 로 둔다. 둘 다 프로그램을 돌려 보며 나열할 수 있으므로 재귀적 열거 가능하다. 둘을 가르는 계산 가능 집합 $C$ 가 있다고 하자. 입력 $x$ 가 $C$ 에 들면 $1$ 을, 들지 않으면 $0$ 을 내는 프로그램의 번호를 $e$ 라 하자. $e\in C$ 이면 $\varphi_e(e)=1$ 이므로 $e\in B$ 인데 $B\cap C=\varnothing$ 에 어긋난다. $e\notin C$ 이면 $\varphi_e(e)=0$ 이므로 $e\in A\subseteq C$ 가 되어 어긋난다. 그래서 $A,B$ 는 재귀적으로 분리할 수 없다.

# 성질

## Tennenbaum 정리

$M$ 이 PA 의 가산 비표준 모형이면 $M$ 의 덧셈도 곱셈도 계산 가능하지 않다. 특히 계산 가능한 PA 의 모형은 표준 모형과 동형인 것뿐이다.[^1]

## 증명

증명은 세 단계다.[^2]

첫째, $M$ 이 계산 가능하지 않은 집합 $C\subseteq\mathbb N$ 을 정한다. 재귀적으로 분리할 수 없는 $A,B$ 를 잡는다. 재귀적 열거 가능 집합은 유계 한정사(bounded quantifier)만 쓴 논리식 $\alpha,\beta$ 로 $A=\lbrace x:\exists y\thinspace\alpha(x,y)\rbrace$, $B=\lbrace x:\exists z\thinspace\beta(x,z)\rbrace$ 꼴로 쓸 수 있다. $A$ 와 $B$ 가 서로소이므로, 표준 자연수 $k$ 마다 다음 문장이 $\mathbb N$ 에서 참이다.

$$
\forall x\lt k\thinspace\forall y\lt k\thinspace\forall z\lt k\thinspace\neg\bigl(\alpha(x,y)\wedge\beta(x,z)\bigr)
$$

유계 한정사만 쓴 문장은 $\mathbb N$ 과 $M$ 에서 참 거짓이 같으므로 이 문장은 $M$ 에서도 참이다. $M$ 에서 이 성질을 갖는 $k$ 의 집합은 논리식으로 정의되고 표준 자연수를 모두 담는다. 표준 부분은 정의할 수 없으므로(정의할 수 있다면 귀납 공리로 $M$ 전체가 되어야 한다) 이 집합은 비표준 원소 $\zeta$ 도 담는다. 이 넘침(overspill) 논법이 증명의 중심이다. 이제 다음과 같이 둔다.

$$
C=\lbrace n\in\mathbb N:M\models\exists y\lt\zeta\thinspace\alpha(n,y)\rbrace
$$

$n\in A$ 이면 증인 $y$ 가 표준이라 $\zeta$ 보다 작으므로 $n\in C$ 다. $n\in B$ 이면 표준 증인 $z\lt\zeta$ 가 있으므로, $\zeta$ 가 가진 성질에 따라 $y\lt\zeta$ 인 $\alpha(n,y)$ 가 없어 $n\notin C$ 다. 그래서 $C$ 는 $A$ 와 $B$ 를 가르고, 계산 가능하지 않다.

둘째, $C$ 를 부호화하는 원소 $a\in M$ 이 있다. PA 안에서 $n\lt\zeta$ 이고 $\exists y\lt\zeta\thinspace\alpha(n,y)$ 인 $n$ 마다 $p_n$ 을 모두 곱한 수 $a$ 를 정의할 수 있고, 표준 $n$ 에 대해 $n\in C$ 인 것과 $M$ 안에서 $p_n\mid a$ 인 것이 같다.[^2]

셋째, 덧셈이 계산 가능하면 직관 절의 절차로 $C$ 가 계산 가능해져 모순이다. 곱셈에 대해서도 비슷한 논증이 성립한다.[^1]

## 더 약한 이론

PA 의 귀납 공리를 유계 한정사 논리식으로 제한한 이론 $I\Delta_0$ 에서도 같은 논증이 통한다. 유계 존재 한정사(bounded existential quantifier)만 쓴 논리식으로 귀납을 제한한 $IE_1$ 의 비표준 모형도 덧셈만 남긴 구조가 계산 가능하지 않다.[^2]

# 활용

- 비표준 모형의 복잡도. 콤팩트성 정리나 완전성 정리로 얻은 비표준 모형은 계산할 수 있는 꼴로 주어지지 않는다. Jockusch 와 Soare 는 [Turing 차수](turing-degrees.md)가 낮은(low) PA 의 모형이 있음을 보였다.[^1] 그래서 비표준 모형을 계산하는 데 드는 정보는 정지 문제보다 적게 줄일 수 있지만, 계산 가능한 수준까지는 내려가지 않는다.
- 표준 체계. 비표준 모형 $M$ 의 원소가 부호화하는 집합 전체를 $M$ 의 표준 체계(standard system)라 한다. 증명의 첫째와 둘째 단계는 가산 비표준 모형의 표준 체계가 계산 가능하지 않은 집합을 담는다는 것을 보인다.[^2]
- [Presburger 산술](presburger-arithmetic.md)과의 대비. 덧셈만 다루는 이론은 결정 가능하지만, PA 의 비표준 모형에서는 덧셈만 남긴 구조조차 계산 가능하지 않다.

[^1]: Tennenbaum's theorem, Wikipedia, https://en.wikipedia.org/wiki/Tennenbaum%27s_theorem . 원 결과는 S. Tennenbaum, "Non-Archimedean models for arithmetic", Notices of the American Mathematical Society 6 (1959), 270.

[^2]: R. Kaye, Tennenbaum 정리 해설, 정의, 정리 2.1, 2.4, 2.7, 2.8 과 그 뒤의 주석, https://web.mat.bham.ac.uk/R.W.Kaye/papers/tennenbaum/tennrosser

# 연관 문서

## 선수지식

- [Peano 공리](peano-axioms.md)
- [계산 가능성](computability.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #computation #foundations
