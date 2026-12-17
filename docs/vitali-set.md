# Vitali 집합

# 개요

**Vitali 집합(Vitali set)** 은 [실수](real-numbers.md)를 차가 유리수인 것끼리 묶고 묶음마다 대표를 하나씩 고른 집합이다. 이 집합을 $\lbrack 0,1)$ 안에서 고르고 유리수만큼씩 셀 수 있게 많이 옮기면, 옮긴 것들이 서로 겹치지 않고 $\lbrack 0,1)$ 을 덮는다. 옮겨도 길이가 같아야 하므로 길이를 $0$ 으로 두면 전체 길이가 $0$ 이고 양수로 두면 무한대가 되어, 이 집합에는 길이를 줄 수 없다.

# 직관

$\lbrack 0,1)$ 에서 차가 유리수인 두 수를 같은 묶음에 넣으면 $0$ 과 $1/2$ 과 $3/7$ 이 한 묶음이고, $\sqrt2/2$ 는 거기에 유리수를 더해 나오는 수들과 한 묶음이다. 한 묶음은 그 안의 수 하나에 유리수를 더해 얻는 것 전부여서 묶음마다 원소가 셀 수 있게 많고, 묶음은 셀 수 없이 많다.

묶음마다 수를 하나씩 골라 모은 집합을 $V$ 라 하고, $\lbrack 0,1)$ 의 유리수 $q$ 마다 $V$ 를 $q$ 만큼 옮기되 $1$ 을 넘는 부분은 $1$ 을 뺀다. 옮긴 것 둘이 한 점을 공유하면 그 점에서 나온 대표 둘의 차가 유리수이므로 같은 묶음의 대표이고, 묶음마다 대표가 하나이므로 두 옮김이 같은 것이다.

그러므로 옮긴 것들은 서로 겹치지 않는다. $x\in\lbrack 0,1)$ 이 속한 묶음의 대표를 $v$ 라 하면 $x-v$ 는 유리수이고 $x$ 는 그만큼 옮긴 조각에 들어 있으므로, 옮긴 것들이 $\lbrack 0,1)$ 을 덮는다. $\lbrack 0,1)$ 을 평행이동으로 서로 옮겨 가는 조각 셀 수 있게 많은 것으로 겹침 없이 갈랐다.

# 정의

## 구성

$\lbrack 0,1)$ 에서 $x\sim y$ 를 $x-y\in\mathbb Q$ 로 정의하면 [동치관계](equivalence-relations.md)다. 각 동치류(equivalence class)에서 원소를 하나씩 고른 집합 $V\subseteq\lbrack 0,1)$ 을 **Vitali 집합** 이라 한다. 동치류가 셀 수 없이 많으므로 이 선택에 [선택공리](axiom-of-choice.md)를 쓴다.

직관 절의 $0$, $1/2$, $3/7$ 이 든 동치류는 $\mathbb Q\cap\lbrack 0,1)$ 전체이므로 $V$ 는 유리수를 정확히 하나 포함한다. $\sqrt2/2$ 의 동치류는 $\sqrt2/2+q\bmod 1$ ($q\in\mathbb Q$) 꼴의 수 전체이고 $V$ 는 그 가운데 하나를 포함한다.

## 유리수 평행이동

$q\in\mathbb Q\cap\lbrack 0,1)$ 에 대해 $1$ 을 법으로 한 평행이동(translation modulo 1)을 다음 집합으로 쓴다.

$$
V\oplus q=\lbrace v+q\bmod 1\mid v\in V\rbrace
$$

유리수 동치류의 대표를 $0$ 으로 고르면 $V\oplus 1/2$ 는 $1/2$ 을 포함한다. Lebesgue [측도](measure.md) $\lambda$ 는 평행이동에 불변이고, $\lbrack 0,1)$ 안에서 잘라 옮기는 이 연산에 대해서도 불변이다. $A\subseteq\lbrack 0,1)$ 을 $A\cap\lbrack 0,1-q)$ 와 $A\cap\lbrack 1-q,1)$ 로 나누면 앞은 $q$ 만큼, 뒤는 $q-1$ 만큼 평행이동되고, 두 조각의 측도가 각각 보존된다.

# 성질

## 비가측성

Vitali 가 증명한 정리에 따르면 $V$ 는 Lebesgue 가측이 아니다[^1].

1. $q\ne q'$ 이면 $(V\oplus q)\cap(V\oplus q')=\varnothing$ 이다. 공통 원소가 있으면 대표 $v,v'$ 의 차가 유리수이므로 $v=v'$ 이고 $q=q'$ 이 된다.
2. $q$ 가 $\mathbb Q\cap\lbrack 0,1)$ 을 모두 지날 때 $V\oplus q$ 들의 서로소 합집합은 $\lbrack 0,1)$ 이다. $x$ 가 속한 동치류의 대표를 $v$ 라 하면 $x-v\bmod 1$ 이 그 $q$ 다.
3. $V$ 가 가측이라 하고 $c=\lambda(V)$ 라 하자. 평행이동 불변성으로 $\lambda(V\oplus q)=c$ 이고, 가산가법성으로 다음 등식이 성립한다.

$$
1=\lambda\bigl(\lbrack 0,1)\bigr)=\sum c
$$

합은 $q\in\mathbb Q\cap\lbrack 0,1)$ 에 걸친다. $c=0$ 이면 오른쪽이 $0$ 이고 $c\gt 0$ 이면 발산한다. 어느 쪽도 $1$ 이 아니므로 $V$ 는 가측이 아니다.

## 측도의 확장 불가

$\mathbb R$ 의 모든 부분집합에 값을 주면서 평행이동에 불변이고 가산가법이며 구간의 값이 그 길이인 측도는 없다.

위 증명이 $\lambda$ 의 성질 가운데 이 넷만 썼다. 그러므로 Lebesgue 측도를 멱집합 전체로 넓히려는 시도는 이 넷 가운데 하나를 버려야 한다. Lebesgue 측도는 정의역을 가측집합으로 좁히는 쪽을 택한다.

## 선택공리의 세기

Solovay 의 정리에 따르면, 도달불가능 기수(inaccessible cardinal)가 존재하는 [ZFC 공리계](zfc-axioms.md)(Zermelo–Fraenkel 집합론에 선택공리를 더한 것)의 모형에서, ZF(Zermelo–Fraenkel 집합론)에 의존 선택(dependent choice)을 더한 체계의 모형으로 $\mathbb R$ 의 모든 부분집합이 Lebesgue 가측인 것이 있다[^2].

이 모형에서는 Vitali 집합이 만들어지지 않는다. 비가측 집합의 존재는 의존 선택보다 강한 선택 원리를 요구한다.

# 활용

- 측도는 위 따름정리 때문에 정의역을 멱집합이 아니라 시그마 대수로 잡는다. 가측집합이라는 제한이 기술적 편의가 아니다.
- [Banach–Tarski 분해](banach-tarski.md)와 충돌하는 조건이 다르다. Vitali 집합은 가산가법성과 충돌하고, 3 차원의 분해는 유한가법성만으로도 충돌한다. 직선과 평면에서는 모든 부분집합에 값을 주는 유한가법 불변 측도가 있다.
- 선택공리의 사용 등급을 나누는 예다. Solovay 의 정리에 따르면 도달불가능 기수가 무모순일 때, ZF 에 의존 선택을 더한 체계로는 Vitali 집합의 존재를 증명할 수 없다.

[^1]: G. Vitali, *Sul problema della misura dei gruppi di punti di una retta*, Bologna, 1905.

[^2]: R. M. Solovay, *A model of set-theory in which every set of reals is Lebesgue measurable*, Annals of Mathematics 92 (1970), 1–56.

# 연관 문서

## 선수지식

- [측도](measure.md)
- [선택공리](axiom-of-choice.md)

## 더 알아보기

아직 연결한 문서가 없다.

#measure_theory #set_theory #analysis #foundations
