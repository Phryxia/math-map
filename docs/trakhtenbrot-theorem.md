# Trakhtenbrot 정리

# 개요

**Trakhtenbrot 정리(Trakhtenbrot's theorem)** 는 1차 문장에 대해, 그 문장을 참으로 만드는 유한 구조가 있는지를 판정하는 알고리즘이 없다는 정리다. 원소가 유한 개인 선형순서에는 가장 큰 원소가 있지만 자연수의 순서 $(\mathbb N,\lt)$ 에는 없다. 그래서 "선형순서에는 가장 큰 원소가 있다" 는 모든 구조에서 참인 문장을 증명하는 보통의 증명 체계로는 증명되지 않는다. 이 정리는 정지 문제를 유한 구조의 문제로 옮긴다. 그래서 모든 유한 구조에서 참인 문장을 모두, 그리고 그것만 증명하는 체계는 있을 수 없다.

# 직관

[1차 논리](first-order-logic.md)의 완전성 정리(completeness theorem)는 모든 구조에서 참인 문장이 증명된다고 말한다. 데이터베이스처럼 유한 구조만 다루는 경우에는 모든 유한 구조에서 참인 문장을 증명하고 싶다. 다음 문장을 본다.

$$
\mathrm{LO}(\lt)\to\exists x\thinspace\forall y\thinspace\neg(x\lt y)
$$

$\mathrm{LO}(\lt)$ 는 $\lt$ 가 엄격한 선형순서(strict linear order, LO 는 linear order 의 머리글자)라는 세 공리의 논리곱(conjunction)이다. 세 공리는 비반사(irreflexivity), 추이(transitivity), 비교 가능(totality)이다. 원소가 유한 개인 선형순서에는 가장 큰 원소가 있으므로 이 문장은 모든 유한 구조에서 참이다. $(\mathbb N,\lt)$ 에서는 거짓이므로 완전성 정리의 증명 체계로는 증명되지 않는다.

그러면 유한 구조에서 참인 문장만을 위한 새 증명 체계를 만들 수 있는가. 증명 체계가 있으면 증명을 차례로 나열해 그런 문장을 모두 나열할 수 있다. 어떤 유한 구조에서 거짓인 문장은 이렇게 찾는다. 크기가 $1, 2, 3, \dots$ 인 유한 구조를 차례로 만들고, 각 구조에서 문장의 참 거짓을 계산한다. 그러면 거짓이 되는 구조를 언젠가 만난다. 두 쪽이 다 나열되면 문장 하나가 어느 쪽인지 판정하는 알고리즘이 생긴다.

그런 알고리즘은 없다. 문장이 모든 유한 구조에서 참인 것은 그 부정이 유한 모형을 갖지 않는 것과 같으므로, 문장이 유한 모형을 갖는지 판정할 수 없다는 것을 보이면 된다. 계산을 마치는 기계의 계산 과정은 유한한 표다. 기계마다 문장을 하나 만드는데, 그 문장의 유한 모형은 "이 기계가 멈출 때까지의 계산 과정을 적은 표" 뿐이게 한다. 이 문장이 유한 모형을 갖는지 판정하면 [정지 문제](halting-problem.md)가 풀린다.

# 정의

## 유한 만족가능성과 유한 타당성

언어 $L$ 위의 1차 문장 $\varphi$ 가 **유한 만족가능(finitely satisfiable)** 하다는 것은 $\varphi$ 를 만족하는 유한 $L$ 구조가 있다는 뜻이다. $\varphi$ 가 **유한 타당(finitely valid)** 하다는 것은 모든 유한 $L$ 구조가 $\varphi$ 를 만족한다는 뜻이다. $\varphi$ 가 모든 $L$ 구조에서 참이면 **타당(valid)** 하다고 한다. 직관 절의 문장은 유한 타당하지만 타당하지 않다. 그 부정 $\mathrm{LO}(\lt)\wedge\forall x\thinspace\exists y\thinspace(x\lt y)$ 는 $(\mathbb N,\lt)$ 에서 참이므로 만족가능하지만, 유한 선형순서에는 가장 큰 원소가 있으므로 유한 만족가능하지 않다.

$\varphi$ 가 유한 타당한 것은 $\neg\varphi$ 가 유한 만족가능하지 않은 것과 같다. 유한 만족가능한 문장 전체를 $\mathrm{FinSat}\_L$ 이라 쓰고(finite satisfiability 의 줄임), 유한 타당한 문장 전체를 $\mathrm{FinVal}\_L$ 이라 쓴다(finite validity 의 줄임).

# 성질

## Trakhtenbrot 정리

$L$ 에 이항 관계 기호가 하나 이상 있으면, $\mathrm{FinSat}\_L$ 은 재귀적으로 열거 가능(recursively enumerable, [계산 가능성](computability.md) 문서의 "인식 가능")하지만 결정 가능(decidable)하지 않다.[^1] 따라서 $\mathrm{FinVal}\_L$ 은 재귀적으로 열거 가능하지 않다.

$\mathrm{FinSat}\_L$ 이 열거 가능한 까닭은 이렇다. 문장 $\varphi$ 와 크기 $n$ 의 쌍을 차례로 돌며, $\varphi$ 에 나오는 기호만 해석한 크기 $n$ 의 구조(유한 개다)를 모두 만들고, 각 구조에서 $\varphi$ 의 참 거짓을 계산한다. 결정 불가능성은 정지 문제의 환원이다. Turing 기계(Turing machine) $M$ 마다 문장 $\varphi_M$ 을 만들어, $\varphi_M$ 의 유한 모형이 정확히 $M$ 이 빈 입력에서 멈추는 계산 과정을 적은 표가 되게 한다. $\varphi_M$ 의 원소 하나는 시각 번호이자 테이프 칸 번호로 쓰인다. $\varphi_M$ 은 원소 위의 선형순서와 그 다음 원소 관계, 시각과 칸마다 적힌 기호, 머리 위치, 상태를 나타내는 관계를 쓰고, 이웃한 두 시각이 $M$ 의 규칙을 따른다는 것과 마지막 시각에 멈춤 상태라는 것을 적는다.

$M$ 이 멈추면 그 계산의 표가 $\varphi_M$ 의 유한 모형이다. 거꾸로 $\varphi_M$ 이 유한 모형을 가지면 그 선형순서는 $\lbrace 0,1,\dots,n-1\rbrace$ 과 동형이다. 그래서 모든 시각이 첫 시각에서 다음 원소 관계를 몇 번 따라가면 닿고, 각 시각의 행은 앞 시각의 행에서 $M$ 의 규칙으로 나오므로, 표는 빈 입력에서 시작해 멈춤 상태에 이르는 실제 계산이다. 무한 모형에서는 앞 원소가 없는 시각이 생길 수 있어 이 논증이 깨지므로, $\varphi_M$ 은 $M$ 이 멈추지 않아도 무한 모형을 가질 수 있다. 관계 기호가 여럿인 $\varphi_M$ 은 이항 관계 하나로 다른 관계들을 부호화해 언어 $L$ 로 옮긴다.[^1]

$\mathrm{FinVal}\_L$ 이 열거 가능하다면 $\varphi\notin\mathrm{FinSat}\_L$ 일 필요충분조건이 $\neg\varphi\in\mathrm{FinVal}\_L$ 이므로 $\mathrm{FinSat}\_L$ 의 여집합도 열거 가능하다. 집합과 여집합이 다 열거 가능하면 결정 가능하므로 모순이다.

## 유한 구조에서의 완전성의 실패

증명이 유한한 기호열이고 주어진 기호열이 증명인지 알고리즘으로 확인할 수 있으면, 증명되는 문장 전체는 재귀적으로 열거 가능하다. 그러므로 유한 타당한 문장을 모두, 그리고 그것만 증명하는 증명 체계는 없다. 직관 절의 문장은 모든 구조를 위한 증명 체계가 유한 타당한 문장을 놓친다는 것의 예다.

콤팩트성 정리(compactness theorem)도 유한 구조로 한정하면 성립하지 않는다. $n$ 마다 "원소가 $n$ 개 이상이다" 라는 문장을 모은 집합을 보자. 이 집합의 유한 부분집합은 모두 충분히 큰 유한 모형을 갖지만, 집합 전체는 유한 모형을 갖지 않는다.[^2]

## 단항 언어

$L$ 에 함수 기호가 없고 관계 기호가 모두 단항이면 $\mathrm{FinSat}\_L$ 은 결정 가능하다.[^3] 단항 관계 $k$ 개는 원소를 $2^k$ 가지 종류로 나눌 뿐이고, 한정사가 $q$ 겹까지 겹친 문장은 각 종류의 원소 수를 $q$ 까지만 구별한다. 그래서 크기가 $q\cdot 2^k$ 이하인 구조만 검사하면 된다. 이항 관계 하나가 들어오면 이런 상한이 없어진다. 유한 모형이 있을 때 그 크기의 상한을 문장으로부터 계산하는 함수는 없다. 이항 함수 기호 하나만 더해도 결정 불가능하다.[^3]

# 활용

- 유한 모형론(finite model theory). 유한 구조에서는 완전성과 콤팩트성을 쓸 수 없으므로, 1차 논리의 표현력은 [Ehrenfeucht–Fraïssé 게임](ehrenfeucht-fraisse-games.md) 같은 조합적 방법으로 다룬다.
- 데이터베이스 질의의 정적 분석. 관계 대수(relational algebra)의 질의는 같은 답을 내는 1차 논리식으로 옮길 수 있다. 그래서 질의의 답이 비지 않는 유한 데이터베이스가 있는지, 두 질의가 모든 유한 데이터베이스에서 같은 답을 내는지를 판정하는 알고리즘은 없다.[^4]
- 결정 가능한 조각. 한정사 접두부(quantifier prefix)는 [한정사 표준형](prenex-normal-form.md) 문장의 맨 앞에 늘어선 한정사의 열이다. 이 꼴로 1차 문장을 나누면 결정 가능한 부류가 있다. 함수 기호가 없는 $\exists^\ast\forall^\ast$ 꼴 문장의 부류(Bernays–Schönfinkel 부류)는 만족가능한 문장이 크기가 문장으로부터 계산되는 상한 이하인 모형을 갖는다는 작은 모형 성질(small model property)을 가진다.[^5]

[^1]: Б. А. Трахтенброт(B. A. Trakhtenbrot), "Невозможность алгорифма для проблемы разрешимости на конечных классах"(Impossibility of an algorithm for the decision problem in finite classes), Doklady Akad. Nauk SSSR **70** (1950), 569–572. 현대적 서술은 L. Libkin, *Elements of Finite Model Theory*, Springer (2004), 9.1 절 "Trakhtenbrot's Theorem and Failure of Completeness", DOI 10.1007/978-3-662-07003-1.
[^2]: L. Libkin, *Elements of Finite Model Theory*, Proposition 3.2, https://homepages.inf.ed.ac.uk/libkin/fmt/fmt.pdf
[^3]: Monadic predicate calculus, Wikipedia, https://en.wikipedia.org/wiki/Monadic_logic
[^4]: TU Wien 데이터베이스 이론 강의 4, https://dbai.tuwien.ac.at/staff/mlanzing/dbt/dbt_4.pdf
[^5]: TU Dresden 유한 모형론 강의 9, https://iccl.inf.tu-dresden.de/w/images/1/15/FMT-Lecture9.pdf

# 연관 문서

## 선수지식

- [1차 논리](first-order-logic.md)
- [정지 문제](halting-problem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#logic #computation #foundations
