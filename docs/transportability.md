# 전이 가능성

# 개요

**전이 가능성(transportability)** 은 한 모집단에서 실험으로 얻은 인과 효과를 다른 모집단으로 옮겨 쓸 수 있는지, 옮길 수 있으면 어떤 식으로 옮기는지를 정하는 문제다. 한 도시에서 약의 임상시험을 했는데 그 약을 쓸 다른 도시는 노인의 비율이 훨씬 높다면, 시험에서 얻은 회복률을 그대로 쓸 수 없다. 두 모집단이 어느 변수에서 다른지를 인과 그래프에 표시하고, [do 계산법](do-calculus.md)으로 시험 결과와 대상 도시의 관찰 자료만으로 효과를 적는 식을 유도한다.

# 직관

도시 A 에서 약 $X$ 의 무작위 시험을 했다. 회복 $Y$ 의 비율을 나이 $Z$ 에 따라 나누어 다음 표에 적었다.

| 나이 Z | 투약 | 위약 |
| ------ | ---- | ---- |
| 젊음   | 0.8  | 0.6  |
| 늙음   | 0.4  | 0.3  |

도시 A 의 젊은 사람 비율은 $0.7$ 이므로 투약 회복률과 위약 회복률은 다음 두 값이고, 효과는 $0.17$ 이다.

$$
\begin{gathered}
0.7\cdot 0.8+0.3\cdot 0.4=0.68\cr
0.7\cdot 0.6+0.3\cdot 0.3=0.51
\end{gathered}
$$

도시 B 는 젊은 사람 비율이 $0.3$ 이다. 두 도시의 차이가 나이 분포뿐이고 같은 나이에서는 약이 같은 효과를 낸다면, 표의 값을 도시 B 의 나이 분포로 다시 평균 내면 된다. 투약 회복률과 위약 회복률은 다음 두 값이고, 효과는 $0.13$ 이다.

$$
\begin{gathered}
0.3\cdot 0.8+0.7\cdot 0.4=0.52\cr
0.3\cdot 0.6+0.7\cdot 0.3=0.39
\end{gathered}
$$

이 계산은 "두 도시의 차이가 나이 분포뿐이다" 라는 가정에 기댄다. 차이가 약의 흡수율처럼 약을 먹은 뒤에 정해지는 변수에서 생기면 같은 계산이 틀린다. 그래서 두 모집단이 어느 변수의 생성 규칙에서 다른지를 그래프에 적고, 그 그래프에서 어떤 식이 맞는지를 정한다.

# 정의

인과 그래프, 개입 $\mathrm{do}(x)$, d 분리, 그래프 $G_{\overline X}$ 와 세 규칙은 [do 계산법](do-calculus.md) 문서의 정의를 쓴다. 실험을 한 모집단을 $\Pi$, 효과를 알고 싶은 모집단을 $\Pi^\ast$ 로 적고, $\Pi^\ast$ 의 확률에는 $P^\ast$ 를 쓴다.

**선택 그래프(selection diagram)** 는 두 모집단에 공통인 인과 그래프 $G$ 에 선택 변수(selection variable) $S$ 를 더한 그래프다. $S\to V$ 는 변수 $V$ 를 부모에서 정하는 규칙, 곧 $P(v\mid\mathrm{pa}(v))$ 가 두 모집단에서 다를 수 있다는 표시다. $S$ 에서 화살표가 오지 않는 변수는 두 모집단에서 같은 규칙으로 정해진다. 직관 절의 선택 그래프는 다음 그래프다.

```mermaid
graph LR
  S((S)) --> Z[나이 Z]
  Z --> X[약 X]
  Z --> Y[회복 Y]
  X --> Y
```

$P^\ast(\cdot)$ 는 $P(\cdot\mid s)$ 로 쓸 수 있다. $\Pi$ 의 개입 분포 전체와 $\Pi^\ast$ 의 관찰 분포 $P^\ast(v)$ 가 같은 두 모형이 언제나 같은 $P^\ast(y\mid\mathrm{do}(x))$ 를 주면 $P^\ast(y\mid\mathrm{do}(x))$ 를 **전이 가능(transportable)** 하다고 한다[^1].

# 성질

## S 허용 집합과 재가중 공식

변수 집합 $Z$ 에 대해 $G_{\overline X}$ 에서 $Y$ 와 $S$ 가 $Z\cup X$ 로 d 분리되면 $Z$ 를 **S 허용(S-admissible)** 집합이라 한다. 이때 다음 등식이 성립하고[^1], 합은 $z$ 의 모든 값에 걸친다.

$$
P^\ast(y\mid\mathrm{do}(x))=\sum P(y\mid\mathrm{do}(x),z)\thinspace P^\ast(z\mid\mathrm{do}(x))
$$

증명은 $P^\ast(y\mid\mathrm{do}(x))$ 를 $P(y\mid\mathrm{do}(x),s)$ 로 쓰는 데서 시작한다. 이것을 $z$ 로 나누어 더하면 다음 식이 되고, 합은 $z$ 의 모든 값에 걸친다.

$$
\sum P(y\mid\mathrm{do}(x),z,s)\thinspace P(z\mid\mathrm{do}(x),s)
$$

첫째 인수는 S 허용 조건과 규칙 1 로 $s$ 를 지우면 $\Pi$ 의 실험에서 얻는 값이 되고, 둘째 인수는 $P^\ast(z\mid\mathrm{do}(x))$ 다.

$Z$ 가 $X$ 의 후손이 아니면 규칙 3 으로 $P^\ast(z\mid\mathrm{do}(x))$ 가 $P^\ast(z)$ 와 같다. 직관 절에서 나이 $Z$ 는 $S\to Z\to Y$ 를 막으므로 S 허용 집합이고, 공식은 표의 값을 도시 B 의 나이 분포로 평균 낸 계산과 같다.

## 매개 변수에서 생긴 차이

선택 그래프가 $X\to Z\to Y$, $S\to Z$ 이고 $X$ 와 다른 변수 사이에 측정하지 않은 공통 원인이 없으면 다음 등식이 성립하고[^1], 합은 $z$ 의 모든 값에 걸친다.

$$
P^\ast(y\mid\mathrm{do}(x))=\sum P(y\mid\mathrm{do}(x),z)\thinspace P^\ast(z\mid x)
$$

$Z$ 는 $S\to Z\to Y$ 를 막으므로 S 허용 집합이다. $Z$ 가 $X$ 의 후손이므로 $P^\ast(z\mid\mathrm{do}(x))$ 를 $P^\ast(z)$ 로 바꿀 수 없고, $X$ 에서 $Z$ 로 가는 뒷문 경로가 없으므로 규칙 2 로 $P^\ast(z\mid x)$ 로 바꾼다. 대상 모집단에서 약을 먹은 사람의 흡수율 분포를 관찰해야 하고, 나이 분포만으로는 부족하다.

## 그대로 옮기는 경우

$G_{\overline X}$ 에서 $Y$ 와 $S$ 가 $X$ 로 d 분리되면 빈 집합이 S 허용 집합이고, $P^\ast(y\mid\mathrm{do}(x))$ 는 $P(y\mid\mathrm{do}(x))$ 와 같다. $S$ 에서 화살표를 받는 변수가 $Y$ 의 조상이 아니면 이 조건이 성립한다. 예를 들어 두 도시에서 다른 것이 회복과 무관한 언어 능력 점수뿐이면 시험 결과를 그대로 쓴다.

## 옮길 수 없는 예

선택 그래프가 $S\to Y$, $X\to Y$ 이고 측정하지 않은 $U$ 가 $X$ 와 $Y$ 에 함께 영향을 주면 $P^\ast(y\mid\mathrm{do}(x))$ 는 전이 가능하지 않다[^1]. $\Pi$ 의 실험은 $Y$ 를 정하는 규칙에 대해 $\Pi^\ast$ 에서 쓸 정보를 주지 못하고, $\Pi^\ast$ 의 관찰 분포만으로는 do 계산법 문서의 식별 불가능한 예와 같은 이유로 효과가 정해지지 않는다.

## 완전성

$P^\ast(y\mid\mathrm{do}(x))$ 가 전이 가능하면, 그 식은 선택 변수를 더한 그래프에서 세 규칙과 확률의 기본 연산만으로 유도할 수 있다[^2]. 전이 가능한지를 그래프에서 판정하고 가능하면 식을 내놓는 알고리즘이 있다[^2].

# 활용

- 임상시험의 외적 타당도(external validity). 시험에 참여한 사람들과 약을 쓸 사람들의 차이를 선택 그래프에 적고, S 허용 집합으로 재가중해 대상 모집단의 효과를 계산한다[^3].
- 여러 실험의 결합. 서로 다른 모집단 여러 곳의 실험을 한 대상 모집단으로 옮길 때, 각 모집단마다 선택 변수를 두고 어느 모집단의 어느 실험에서 어느 인수를 가져올지를 같은 방법으로 정한다. 이 문제를 메타 전이 가능성(meta-transportability)이라 한다[^4].
- 표본 선택 편향(selection bias). 표본에 들어오는 규칙이 변수에 따라 다를 때, 표본에 든 것을 나타내는 변수를 그래프에 더하고 같은 꼴의 d 분리 조건으로 모집단 분포를 되찾을 수 있는지를 정한다[^5].

[^1]: J. Pearl, E. Bareinboim, "Transportability of causal and statistical relations: a formal approach", *Proceedings of AAAI* (2011).
[^2]: E. Bareinboim, J. Pearl, "Transportability of causal effects: completeness results", *Proceedings of AAAI* (2012).
[^3]: J. Pearl, E. Bareinboim, "External validity: from do-calculus to transportability across populations", *Statistical Science* 29 (2014), 579–595.
[^4]: E. Bareinboim, J. Pearl, "Meta-transportability of causal effects: a formal approach", *Proceedings of AISTATS* (2013).
[^5]: E. Bareinboim, J. Tian, J. Pearl, "Recovering from selection bias in causal and statistical inference", *Proceedings of AAAI* (2014).

# 연관 문서

## 선수지식

- [do 계산법](do-calculus.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability #machine_learning
