# Seese 정리

# 개요

**Seese 정리(Seese's theorem)** 는 모든 정점의 이웃이 정해진 수 이하인 그래프에서, 고정된 1차 문장이 참인지를 그래프 크기에 비례하는 시간에 판정할 수 있다는 정리다. 정점이 $n$ 개인 그래프에 삼각형이 있는지를 세 정점을 모두 골라 확인하면 $n^3$ 가지를 본다. 이 정리는 문장의 참 거짓이 정점 주변 근방의 모양을 센 값만으로 정해진다는 국소성을 써서, 정점마다 근방 하나만 보고 판정을 끝낸다.

# 직관

정점마다 이웃이 셋 이하인 그래프에 삼각형이 있는지 확인한다. 문장 $\exists x\thinspace\exists y\thinspace\exists z\thinspace(Exy\wedge Eyz\wedge Ezx)$ 를 글자 그대로 계산하면 정점 세 개의 조 $n^3$ 개를 본다. 그런데 삼각형의 세 정점은 서로 이웃이므로, 정점 $x$ 마다 이웃 셋 가운데 두 개를 골라 서로 이웃인지만 보면 된다. 정점 하나에 드는 확인은 세 번 이하이고, 전체는 $3n$ 번 이하다.

삼각형이 아닌 문장, 예를 들어 "삼각형이 아닌 정점이 둘 이상 있고 서로 거리가 $10$ 보다 멀다" 에서도 같은 일을 할 수 있는지가 물음이다. [Gaifman 국소성 정리](gaifman-locality-theorem.md)는 1차 문장이 정점 주변 반지름 $r$ 근방의 성질과 그런 성질을 가진 먼 정점들의 존재로 적힌다고 말한다. 이웃이 셋 이하이면 반지름 $r$ 근방의 정점 수는 다음 값 이하다.

$$
1+3+3\cdot 2+\cdots+3\cdot 2^{r-1}=3\cdot 2^r-2
$$

이 값은 $n$ 과 무관하므로, 정점마다 근방을 상수 시간에 보고 그 모양을 분류할 수 있다.

# 정의

## 차수 유계 구조

관계 구조 $\mathcal A$ 의 Gaifman 그래프에서 모든 원소의 이웃 수가 $\Delta$ 이하이면 $\mathcal A$ 의 **차수가 $\Delta$ 로 유계(degree bounded by Δ)** 라 한다. 직관 절의 그래프는 $\Delta=3$ 이다.

## 근방 유형과 개수 벡터

반지름 $r$ 근방 $N_r(a)$ 의 동형류를 $a$ 의 **$r$ 근방 유형(r-neighborhood type)** 이라 한다. 차수가 $\Delta$ 로 유계이면 근방의 원소 수가 $r$ 과 $\Delta$ 로 정해진 상수 이하이므로 근방 유형은 유한 가지 $\tau_1,\dots,\tau_N$ 이다. 정수 $t$ 를 정하고 구조마다 다음 벡터를 둔다.

$$
c\_t(\mathcal A)=\bigl(\min(\vert\lbrace a : a\text{ 의 유형이 }\tau_i\rbrace\vert,\thinspace t)\bigr)\_{i=1,\dots,N}
$$

유형마다 그 유형인 원소의 수를 세되 $t$ 이상이면 $t$ 로 자른 것이다. 직관 절에서 $r=1$ 이면 삼각형 위의 정점은 근방에 삼각형이 들어 있는 유형이고, 그래프에 삼각형이 있다는 것은 그런 유형의 개수가 $0$ 이 아니라는 것이다.

# 성질

## 문턱 Hanf 정리

$\Delta$ 와 한정사 깊이 $k$ 가 주어지면 $r$ 과 $t$ 가 있어, 차수가 $\Delta$ 로 유계인 두 구조에서 $c\_t(\mathcal A)=c\_t(\mathcal B)$ 이면 깊이 $k$ 이하의 모든 1차 문장의 참 거짓이 같다.[^1] Hanf 국소성은 근방 유형마다 개수가 정확히 같을 것을 요구하고, 이 정리는 차수가 유계일 때 개수를 $t$ 에서 잘라도 된다고 말한다.

## Seese 정리

$\Delta$ 와 1차 문장 $\varphi$ 를 고정하면, 차수가 $\Delta$ 로 유계인 구조 $\mathcal A$ 가 $\varphi$ 를 만족하는지를 $\mathcal A$ 의 크기에 선형인 시간에 판정하는 알고리즘이 있다.[^2]

증명. 벡터 $c\_t$ 의 값은 유한 가지이므로, 문턱 Hanf 정리에 따라 각 값마다 $\varphi$ 의 참 거짓을 적은 표가 $\varphi$ 에 따라 하나 정해진다. 알고리즘은 원소마다 $N_r(a)$ 를 상수 시간에 모아 유형을 정하고, 유형별 개수를 $t$ 까지 세어 $c\_t(\mathcal A)$ 를 얻은 뒤 표에서 답을 읽는다.

## 상수의 크기

근방 유형의 수가 $r$ 에 대해 지수적으로 늘고 $r$ 은 한정사 깊이에 대해 지수적으로 늘므로, 선형 시간의 상수는 $\varphi$ 에 대해 매우 빠르게 커진다. 차수 제한이 없는 그래프에서는 1차 문장 "크기 $k$ 의 클릭이 있다" 의 판정이 [매개변수 복잡도](parameterized-complexity.md)의 W[1]-난해 문제이므로, 매개변수 복잡도의 표준 가정 아래 어떤 $f$ 와 $c$ 로도 $f(\vert\varphi\vert)\cdot n^c$ 시간에 판정되지 않는다.

# 활용

- 더 넓은 그래프 모임. 근방이 작은 나무폭을 갖는 그래프(국소적으로 나무폭이 유계인 그래프)에서는 근방마다 [Courcelle 정리](courcelle-theorem.md)의 방법을 써서 거의 선형 시간에 판정된다.[^3] 평면 그래프가 이 모임에 든다. 성김의 조건인 [nowhere dense 그래프 모임](nowhere-dense-graph-classes.md)으로 넓히면 $f(\vert\varphi\vert)\cdot n^{1+\varepsilon}$ 시간에 판정된다.[^4]
- 데이터베이스 질의. 1차 문장은 관계 대수(relational algebra)의 질의와 표현력이 같으므로, 각 원소가 맺는 관계의 수가 유계인 데이터에서는 질의 하나를 고정했을 때 그 답을 데이터 크기에 선형인 시간에 구한다.

[^1]: R. Fagin, L. J. Stockmeyer, M. Y. Vardi, "On monadic NP vs monadic co-NP", Information and Computation 120 (1995), 78–92.

[^2]: D. Seese, "Linear time computable problems and first-order descriptions", Mathematical Structures in Computer Science 6 (1996), 505–526.

[^3]: M. Frick, M. Grohe, "Deciding first-order properties of locally tree-decomposable structures", Journal of the ACM 48 (2001), 1184–1206.

[^4]: M. Grohe, S. Kreutzer, S. Siebertz, "Deciding first-order properties of nowhere dense graphs", Journal of the ACM 64 (2017), Article 17.

# 연관 문서

## 선수지식

- [Gaifman 국소성 정리](gaifman-locality-theorem.md)

## 더 알아보기

- [Nowhere dense 그래프 모임](nowhere-dense-graph-classes.md)

#computation #logic #graph_theory
