# 한정사 표준형

# 개요

**한정사 표준형(prenex normal form)** 은 '모든' 과 '어떤' 을 뜻하는 한정사(quantifier)가 논리식의 맨 앞에 모두 모여 있는 꼴이다. $\forall x\thinspace P(x)\to\exists y\thinspace Q(y)$ 는 한정사가 가운데에 섞여 있지만 $\exists x\thinspace\exists y\thinspace(P(x)\to Q(y))$ 와 같은 뜻이고, 이것은 한정사가 모두 앞에 있다. 모든 논리식을 이 꼴로 바꿀 수 있으므로, 앞에 놓인 한정사가 몇 번 번갈아 나오는지 세어 논리식의 복잡도를 잰다.

# 직관

논리식의 복잡도는 한정사가 $\forall$ 과 $\exists$ 사이를 몇 번 오가는지로 잰다. $\forall x\thinspace\exists y\thinspace R(x,y)$ 와 $\exists y\thinspace\forall x\thinspace R(x,y)$ 는 뜻이 다르고, 뒤의 것이 더 강한 주장이다. 자연수에서 $R(x,y)$ 를 $y\ge x$ 로 두면 앞의 식은 참이고 뒤의 식은 가장 큰 자연수가 있다는 말이라 거짓이다. 그런데 $\lnot(\forall x\thinspace P(x)\to\exists y\thinspace Q(y))$ 처럼 한정사가 부정이나 함의의 왼쪽 안에 있으면 뒤집히므로, 적힌 순서만 보고 교대 횟수를 셀 수 없다.

한정사를 앞으로 끌어낸다. $\lnot\forall x\thinspace P(x)$ 는 [De Morgan 법칙](de-morgan-laws.md)의 한정사 판본으로 $\exists x\thinspace\lnot P(x)$ 가 된다. $\chi$ 가 $x$ 를 담지 않는 식일 때, 함의 $\forall x\thinspace P(x)\to\chi$ 는 먼저 $\lnot\forall x\thinspace P(x)\lor\chi$ 로 풀고, 같은 판본으로 $\exists x\thinspace\lnot P(x)\lor\chi$ 가 되고, $\chi$ 에 $x$ 가 없으므로 $\exists x(\lnot P(x)\lor\chi)$ 로 묶인다. 한정사 하나가 맨 앞으로 나왔다.

변수 이름이 겹치면 이 끌어내기가 틀린다. $(\exists x\thinspace P(x))\land(\exists x\thinspace Q(x))$ 를 $\exists x(P(x)\land Q(x))$ 로 쓰면 뜻이 바뀐다. 앞의 식은 $P$ 를 만족하는 원소와 $Q$ 를 만족하는 원소가 각각 있다는 말이고, 뒤의 식은 둘을 함께 만족하는 원소가 하나 있다는 말이다. 두 한정사가 같은 변수 이름을 쓴 것이 원인이므로, 끌어내기 전에 한정사마다 변수 이름을 다르게 바꾼다.

# 정의

## 접두부와 모체

[1차 논리](first-order-logic.md)의 논리식 $\varphi$ 가 다음 꼴이고 $\psi$ 에 한정사가 없으면 $\varphi$ 를 한정사 표준형이라 한다. $n\ge 0$ 이고, $x_1,\dots,x_n$ 은 변수, $\mathsf Q_i$ 는 $\forall$ 이나 $\exists$ 다. $n=0$ 이면 한정사가 없는 식 자체다.

$$
\mathsf Q_1x_1\thinspace\mathsf Q_2x_2\cdots\mathsf Q_nx_n\thinspace\psi
$$

앞부분 $\mathsf Q_1x_1\cdots\mathsf Q_nx_n$ 을 접두부(prefix), 뒤의 $\psi$ 를 모체(matrix)라 한다. 개요의 $\exists x\thinspace\exists y\thinspace(P(x)\to Q(y))$ 는 접두부가 $\exists x\thinspace\exists y$ 이고 모체가 $P(x)\to Q(y)$ 다.

## 변환 절차

논리식 하나를 다음 네 단계로 한정사 표준형으로 옮긴다.

1. 함의와 동치를 $\lnot$, $\land$, $\lor$ 로 푼다. $\varphi\to\psi$ 는 $\lnot\varphi\lor\psi$ 로, $\varphi\leftrightarrow\psi$ 는 두 함의의 논리곱으로 쓴다.
2. 부정을 원자식(atomic formula) 앞까지 밀어 넣는다. 연결사(connective)에는 De Morgan 법칙을, 한정사에는 그 한정사 판본을 쓰고, $\lnot\lnot\varphi$ 는 $\varphi$ 로 지운다.
3. 한정사마다 변수 이름을 서로 다르게 바꾼다. 묶인 변수(bound variable)의 이름을 바꾸는 것은 뜻을 바꾸지 않는다.
4. 한정사를 바깥으로 끌어낸다. $x$ 가 $\psi$ 의 자유 변수(free variable)가 아닐 때 다음이 성립한다.

$$
(\forall x\thinspace\varphi)\land\psi\iff\forall x(\varphi\land\psi),\qquad (\exists x\thinspace\varphi)\lor\psi\iff\exists x(\varphi\lor\psi)
$$

$$
(\exists x\thinspace\varphi)\land\psi\iff\exists x(\varphi\land\psi),\qquad (\forall x\thinspace\varphi)\lor\psi\iff\forall x(\varphi\lor\psi)
$$

$\land$ 와 $\lor$ 는 교환법칙이 성립하므로 $\psi$ 가 왼쪽에 있어도 같다. 1 단계를 건너뛰고 함의를 그대로 둘 때는 다음 규칙을 쓴다.

$$
(\forall x\thinspace\varphi)\to\psi\iff\exists x(\varphi\to\psi),\qquad \psi\to(\forall x\thinspace\varphi)\iff\forall x(\psi\to\varphi)
$$

함의의 왼쪽은 $\lnot\varphi\lor\psi$ 의 $\lnot$ 아래에 있으므로 거기서 나오는 한정사가 뒤집힌다.

직관 절의 $\lnot(\forall x\thinspace P(x)\to\exists y\thinspace Q(y))$ 는 1 단계에서 $\lnot(\lnot\forall x\thinspace P(x)\lor\exists y\thinspace Q(y))$ 가 되고, 2 단계에서 $\forall x\thinspace P(x)\land\forall y\thinspace\lnot Q(y)$ 가 된다. 변수 이름이 이미 다르므로 3 단계는 할 일이 없고, 4 단계에서 $\forall x\thinspace\forall y\thinspace(P(x)\land\lnot Q(y))$ 가 나온다. 접두부에 교대가 없다.

# 성질

## 존재

고전 1차 논리의 모든 논리식 $\varphi$ 에 대해 한정사 표준형 $\varphi'$ 가 있어 $\varphi\leftrightarrow\varphi'$ 가 증명된다[^1]. 이 증명은 정의역이 비어 있지 않다는 1차 논리의 약속을 쓴다. 정의역이 비어 있으면 $\psi$ 가 참일 때 $(\forall x\thinspace\varphi)\to\psi$ 는 참이지만 $\exists x(\varphi\to\psi)$ 는 거짓이다. 직관주의 논리에서는 $\lnot\forall x\thinspace\varphi$ 에서 $\exists x\thinspace\lnot\varphi$ 가 나오지 않으므로 이 정리가 성립하지 않는다.

증명은 논리식의 구조에 대한 귀납이다. 원자식은 접두부가 빈 한정사 표준형이다. $\lnot$ 과 이항 연결사(binary connective)에서는 부분식의 표준형을 받아 위 변환의 2 단계와 4 단계를 쓰고, $\mathsf Qx$ 가 붙은 경우에는 접두부 앞에 $\mathsf Qx$ 를 더한다. 3 단계의 이름 바꾸기가 4 단계의 조건을 보장한다.

## 비유일성

한정사 표준형은 하나로 정해지지 않는다. $\forall x\thinspace P(x)\land\exists y\thinspace Q(y)$ 에서 두 한정사는 어느 쪽을 먼저 끌어내도 되므로 $\forall x\thinspace\exists y(P(x)\land Q(y))$ 와 $\exists y\thinspace\forall x(P(x)\land Q(y))$ 가 둘 다 표준형이다.

접두부의 교대 횟수도 달라질 수 있다. 다음 식을 보자.

$$
\forall x\thinspace P(x)\land\exists y\thinspace Q(y)\land\forall z\thinspace R(z)
$$

이 식을 $\forall x\thinspace\forall z\thinspace\exists y$ 로 끌어내면 교대가 한 번이고 $\forall x\thinspace\exists y\thinspace\forall z$ 로 끌어내면 두 번이다. 그래서 논리식을 계층에 넣을 때는 그 식과 동치인 표준형 가운데 블록 수가 가장 적은 것을 본다.

## 한정사 교대와 계층

접두부의 꼴이 집합의 등급을 정한다. 같은 종류의 한정사가 이어진 덩어리를 블록이라 하자. 산술에서 첫 블록이 $\exists$ 이고 블록이 $n$ 개인 접두부(교대는 $n-1$ 번) 뒤에 유계 한정사만 든 식이 오는 식으로 정의되는 자연수 집합을 $\Sigma_n$, 첫 블록이 $\forall$ 인 것을 $\Pi_n$ 이라 한다. 이 등급이 [산술적 계층](arithmetical-hierarchy.md)이다. [2차 산술](second-order-arithmetic.md)에서는 집합 변수에 붙는 한정사로 같은 방식의 [해석적 계층](analytical-hierarchy.md)을 매긴다.

## Skolem 표준형

한정사 표준형의 접두부에서 $\exists y$ 마다, 그 앞에 나온 $\forall$ 변수 전부를 인자로 받는 새 함수 기호를 두어 $y$ 를 그 함수의 값으로 바꾼 것이 Skolem 표준형(Skolem normal form)이다. 접두부에는 $\forall$ 만 남는다. $\forall x\thinspace\exists y\thinspace R(x,y)$ 에서 $x$ 마다 $y$ 를 골라 주는 함수 기호 $f$ 를 언어에 더해 $\forall x\thinspace R(x,f(x))$ 로 쓴다.

두 논리식은 동치가 아니다. 뒤의 식은 앞의 식을 함의하지만, 앞의 식의 모형에서 $f$ 를 아무렇게나 해석하면 뒤의 식이 거짓일 수 있다. 그러나 만족가능성(satisfiability)은 보존된다. 앞의 식의 모형에서 [선택공리](axiom-of-choice.md)로 $x$ 마다 $y$ 하나를 고르는 함수를 $f$ 의 해석으로 두면 뒤의 식의 모형이 되고, 뒤의 식의 모형은 그대로 앞의 식의 모형이다[^1].

## 한정사 소거와의 차이

한정사 소거(quantifier elimination)는 한정사가 하나도 없는 동치 논리식을 찾는 것이고, [실폐체](real-closed-fields.md)나 대수적 폐체(algebraically closed field)처럼 특정 이론에서만 된다. 한정사 표준형은 모든 1차 논리식에서 되지만 한정사가 남는다. [모형론](model-theory.md)이 어느 이론에서 한정사 소거가 되는지를 다룬다.

# 활용

- [결의법](resolution.md) 기반 자동 정리 증명은 입력 논리식을 Skolem 표준형으로 옮긴 뒤 모체를 논리곱 표준형(conjunctive normal form, CNF)으로 바꿔 절(clause) 집합을 만든다.
- [Herbrand 정리](herbrand-theorem.md)는 Skolem 표준형의 모체에 닫힌 항을 넣은 식들로 만족 불가능성을 판정한다.
- [Löwenheim–Skolem 정리](lowenheim-skolem.md)의 증명이 Skolem 함수로 부분구조를 만든다. 작은 부분집합을 Skolem 함수들로 닫으면 그 집합이 기본 부분구조(elementary substructure)가 된다. 모형에서 참인 존재 주장마다 그 증거가 닫힌 집합 안에 있기 때문이다.
- 산술적 계층의 정의가 접두부의 블록 수를 쓴다. [정지 문제](halting-problem.md)는 "멈추는 단계 수가 존재한다" 꼴로 적히므로 $\Sigma_1$ 에 든다.
- 2차 산술의 부분체계를 가르는 내포 공리(comprehension axiom)는 내포 조건에 허용되는 접두부로 분류된다.

[^1]: https://en.wikipedia.org/wiki/Prenex_normal_form , https://en.wikipedia.org/wiki/Skolem_normal_form . Skolem 함수는 Herbert B. Enderton, *A Mathematical Introduction to Logic*, 2nd ed., Academic Press (2001), ISBN 0-12-238452-0, §4.2 에도 있다.

# 연관 문서

## 선수지식

- [1차 논리](first-order-logic.md)

## 더 알아보기

- [Herbrand 정리](herbrand-theorem.md)
- [결의법](resolution.md)
- [산술적 계층](arithmetical-hierarchy.md)

#logic #foundations #computation
