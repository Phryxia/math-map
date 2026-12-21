# Fodor 보조정리

# 개요

**Fodor 보조정리(Fodor's lemma)** 는 정칙 비가산 기수 $\kappa$ 의 정상집합 $S$ 위에서 각 원소를 그보다 작은 서수로 보내는 함수가, $S$ 의 어떤 정상 부분집합 위에서 상수라는 정리다.[^1] 셀 수 없이 많은 가산 극한 서수 $\alpha$ 마다 $\alpha$ 보다 작은 서수를 하나씩 고른다고 하자. 자연수 $n\ge 1$ 마다 $n-1$ 을 고르면 서로 다른 값을 줄 수 있지만, 가산 극한 서수에서는 어떻게 골라도 같은 값을 받는 서수가 많이 생긴다. Fodor 보조정리는 이 "많이" 를 정상집합으로 재고, 퇴행 함수가 정상집합 위에서 반드시 값을 겹치게 한다는 것을 대각 교집합 하나로 보인다.

# 직관

자연수에서 $f(n)=n-1$ 은 모든 $n\ge 1$ 에서 $f(n)\lt n$ 이고 단사다. 값을 아래로 누르는 함수라도 서로 다른 값을 줄 수 있다.

가산 서수 전체 $\omega\_1$ 에서도 따름서수 $\alpha+1$ 에 $\alpha$ 를 주면 단사다. 그러나 따름서수는 $\omega\_1$ 에서 적은 쪽이다. 극한 서수 전체는 닫히고 비유계인 집합이고, 따름서수는 그 집합과 하나도 만나지 않는다.

극한 서수 $\alpha$ 마다 $f(\alpha)\lt\alpha$ 를 고르면 단사로 만들 수 없다. 값 $\gamma$ 마다 $f$ 가 $\gamma$ 를 주는 서수가 적다고, 곧 닫히고 비유계인 집합 $C\_\gamma$ 를 피한다고 해 보자. 모든 $\gamma\lt\alpha$ 에 대해 $\alpha\in C\_\gamma$ 인 극한 서수 $\alpha$ 를 하나 찾으면, $\gamma=f(\alpha)$ 는 $\alpha$ 보다 작으므로 $\alpha\in C\_\gamma$ 인데 $\alpha$ 는 $f$ 가 $\gamma$ 를 주는 서수라 $C\_\gamma$ 를 피해야 한다. 그런 $\alpha$ 를 찾는 도구가 대각 교집합이다.

# 정의

## 닫힌 비유계 집합과 정상집합

$\kappa$ 를 정칙 비가산 기수라 한다. 정칙의 정의는 [큰 기수](large-cardinals.md)에 있다. $C\subseteq\kappa$ 가 $\kappa$ 미만의 모든 극한 서수 $\alpha$ 에 대해 $C\cap\alpha$ 가 $\alpha$ 에서 비유계일 때마다 $\alpha\in C$ 이면 $C$ 가 **닫혀 있다(closed)** 고 하고, $C$ 가 $\kappa$ 에서 비유계이면 **비유계(unbounded)** 라 한다. 닫히고 비유계인 집합을 **club 집합** 이라 줄여 부른다. 모든 club 집합과 만나는 $S\subseteq\kappa$ 를 **정상집합(stationary set)** 이라 한다.

$\kappa=\omega\_1$ 에서 극한 서수 전체 $\mathrm{Lim}$ 은 club 집합이다. 극한 서수들의 상한은 극한 서수이므로 닫혀 있고, 가산 서수 $\beta$ 마다 $\beta+\omega$ 가 더 큰 극한 서수이므로 비유계다. 두 club 집합의 교집합은 다시 club 집합이므로 $\mathrm{Lim}$ 은 정상집합이다. 따름서수 전체는 $\mathrm{Lim}$ 과 만나지 않으므로 정상집합이 아니다.

## 퇴행 함수

$S\subseteq\kappa\setminus\lbrace 0\rbrace$ 위의 함수 $f\colon S\to\kappa$ 가 모든 $\alpha\in S$ 에서 $f(\alpha)\lt\alpha$ 이면 $f$ 를 **퇴행 함수(regressive function)** 라 한다.[^1] 직관 절의 $f(\alpha+1)=\alpha$ 는 따름서수 위의 퇴행 함수다.

## 대각 교집합

$\kappa$ 의 부분집합 $C\_\gamma$ $(\gamma\lt\kappa)$ 의 **대각 교집합(diagonal intersection)** 은 다음 집합이다.

$$
\mathop{\Delta}\_{\gamma\lt\kappa}C\_\gamma=\lbrace\alpha\lt\kappa:\thinspace\gamma\lt\alpha\text{ 인 모든 }\gamma\text{ 에 대해 }\alpha\in C\_\gamma\rbrace
$$

$\alpha$ 는 자기보다 작은 첨자의 $C\_\gamma$ 에만 들면 된다. $C\_\gamma$ 가 모두 club 집합이면 대각 교집합도 club 집합이다.[^1] $\omega\_1$ 에서 $C\_\gamma$ 를 $\gamma$ 보다 큰 극한 서수 전체로 두면, 극한 서수 $\alpha$ 는 모든 $\gamma\lt\alpha$ 보다 크므로 대각 교집합은 $\mathrm{Lim}$ 에 $0$ 을 더한 집합이다. $0$ 은 자기보다 작은 첨자가 없어 조건이 비어 있으므로 들어간다.

## 정리

$\kappa$ 가 정칙 비가산 기수이고 $S\subseteq\kappa$ 가 정상집합이며 $f\colon S\to\kappa$ 가 퇴행 함수이면, 정상집합 $S'\subseteq S$ 와 $\gamma\lt\kappa$ 가 있어 $S'$ 위에서 $f$ 가 상수 $\gamma$ 다.[^1] Géza Fodor 가 1956 년에 처음 증명했고, 누름 보조정리(pressing down lemma)라고도 부른다.[^1]

# 성질

## 증명

결론이 틀렸다고 하자. 그러면 $\gamma\lt\kappa$ 마다 $X\_\gamma=\lbrace\alpha\in S: f(\alpha)=\gamma\rbrace$ 가 정상집합이 아니므로, $X\_\gamma$ 와 만나지 않는 club 집합 $C\_\gamma$ 가 있다.[^1]

$D=\mathop{\Delta}\_{\gamma\lt\kappa}C\_\gamma$ 는 club 집합이고 $S$ 는 정상집합이므로 $\alpha\in S\cap D$ 가 있다. $\gamma=f(\alpha)$ 로 두면 $f$ 가 퇴행이라 $\gamma\lt\alpha$ 이고, $\alpha\in D$ 이므로 $\alpha\in C\_\gamma$ 다. 그런데 $f(\alpha)=\gamma$ 라 $\alpha\in X\_\gamma$ 이고, $C\_\gamma$ 는 $X\_\gamma$ 와 만나지 않으므로 모순이다.

## 단사인 퇴행 함수는 없다

정상집합 $S$ 위의 퇴행 함수는 단사일 수 없다. 정리의 $S'$ 는 정상집합이라 원소가 둘 이상이고, 그 원소들이 모두 같은 값 $\gamma$ 를 받기 때문이다. 직관 절의 자연수 예에서 단사가 가능했던 것은 $\omega$ 가 비가산이 아니어서이고, $\omega\_1$ 의 따름서수 예에서 가능했던 것은 따름서수 전체가 정상집합이 아니어서다.

## 비정상 아이디얼의 정규성

정상집합이 아닌 $\kappa$ 의 부분집합 전체를 $\mathrm{NS}\_\kappa$ 라 한다. 부분집합 $X\_\gamma$ $(\gamma\lt\kappa)$ 의 대각 합집합을 다음으로 둔다.

$$
\nabla\_{\gamma\lt\kappa}X\_\gamma=\lbrace\alpha\lt\kappa:\thinspace\alpha\in X\_\gamma\text{ 인 }\gamma\lt\alpha\text{ 가 있다}\rbrace
$$

$\mathrm{NS}\_\kappa$ 의 원소들의 대각 합집합이 늘 $\mathrm{NS}\_\kappa$ 에 들 때 $\mathrm{NS}\_\kappa$ 가 정규(normal) 아이디얼이라 한다. Fodor 보조정리를 오늘날에는 $\mathrm{NS}\_\kappa$ 가 정규 아이디얼이라는 진술로 적는다.[^1]

정규성에서 Fodor 보조정리가 나오는 까닭은 이렇다. 퇴행 함수 $f\colon S\to\kappa$ 에서 $X\_\gamma=f^{-1}(\gamma)$ 로 두면, $\alpha\in S$ 마다 $\gamma=f(\alpha)\lt\alpha$ 이므로 $S=\nabla\_{\gamma\lt\kappa}X\_\gamma$ 다. $X\_\gamma$ 가 모두 $\mathrm{NS}\_\kappa$ 에 들고 $\mathrm{NS}\_\kappa$ 가 정규이면 $S$ 도 정상집합이 아니다. 대우를 취하면 $S$ 가 정상집합일 때 어떤 $X\_\gamma$ 가 정상집합이고, 이것이 Fodor 보조정리다.

# 활용

- 트리에서의 판. 반사슬 가산 개의 합집합으로 쓸 수 없는 트리를 특수하지 않은(non-special) 트리라 한다. 특수하지 않은 트리 위에서 각 마디를 트리 순서로 그보다 아래에 있는 마디로 보내는 사상은 특수하지 않은 어떤 부분트리 위에서 상수다.[^1]
- 정상집합의 다른 정의. Jech 가 정의한 정상집합과 더 일반적인 정상집합에서도 같은 꼴의 보조정리가 성립한다.[^1] 이 정상집합은 [proper 강제법](proper-forcing.md)이 보존하는 대상이다.

[^1]: "Fodor's lemma", Wikipedia, https://en.wikipedia.org/wiki/Fodor%27s_lemma

# 연관 문서

## 선수지식

- [큰 기수](large-cardinals.md)

## 더 알아보기

아직 연결한 문서가 없다.

#set_theory #logic #theorem
