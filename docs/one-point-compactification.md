# 한 점 콤팩트화

# 개요

**한 점 콤팩트화(one-point compactification)** 는 콤팩트가 아닌 [위상 공간](topology.md)에 점 하나를 덧붙여 콤팩트 공간을 만드는 구성이다[^1]. Alexandroff 콤팩트화(Alexandroff compactification)라고도 한다. 실직선 $\mathbb R$ 에서 수열 $1,2,3,\dots$ 은 어디로도 수렴하지 않고, [콤팩트성](compactness.md)이 주는 "모든 수열에 수렴하는 부분수열이 있다" 같은 성질을 쓸 수 없다. 양 끝을 한 점 $\infty$ 로 이어 붙이면 $\mathbb R$ 은 원이 되고, 그 수열은 $\infty$ 로 수렴한다.

새 점의 근방을 "콤팩트 집합의 바깥" 으로 정하는 것이 구성의 전부다. 공간이 국소 콤팩트 Hausdorff 이면 결과도 Hausdorff 이고, 원래 공간 위에서 "무한대로 가면 $0$ 이 되는" 함수를 새 공간 위의 연속함수로 다룰 수 있다.

# 직관

$\mathbb R$ 에 점 $\infty$ 를 덧붙여 $\mathbb R^\ast=\mathbb R\cup\lbrace\infty\rbrace$ 를 만든다. $\infty$ 근처라는 말을 "절댓값이 크다" 로 읽는다. 곧 $\infty$ 의 근방은 어떤 $a\gt 0$ 에 대해 $(-\infty,-a)\cup(a,\infty)\cup\lbrace\infty\rbrace$ 를 담는 집합이다. 그러면 $x_n\to+\infty$ 인 수열과 $x_n\to-\infty$ 인 수열이 모두 같은 점 $\infty$ 로 수렴한다.

빠진 구간 $\lbrack -a,a\rbrack$ 는 콤팩트 집합이다. 근방을 콤팩트 집합의 여집합으로 정한 까닭이 여기 있다. 원 $x^2+(y-1)^2=1$ 의 꼭대기 $(0,2)$ 에서 직선 $y=0$ 위의 점 $(t,0)$ 으로 직선을 그어 원과 만나는 다른 점을 짝지으면, $t$ 가 커질수록 그 점이 꼭대기로 다가간다. 이 짝짓기를 꼭대기와 $\infty$ 까지 늘이면 $\mathbb R^\ast$ 와 원이 위상동형이 된다.

# 정의

## 국소 콤팩트

위상 공간 $X$ 의 모든 점 $x$ 에 열린 근방 $U$ 와 콤팩트 집합 $K$ 가 있어 $x\in U\subseteq K$ 이면 $X$ 를 **국소 콤팩트(locally compact)** 하다고 한다. $\mathbb R$ 은 $x\in(x-1,x+1)\subseteq\lbrack x-1,x+1\rbrack$ 이므로 국소 콤팩트다. 유리수 공간 $\mathbb Q$ 는 국소 콤팩트가 아니다. 유리수 $x$ 의 근방은 어떤 $\delta\gt 0$ 에 대해 $(x-\delta,x+\delta)$ 안의 유리수를 모두 담는다. 그 안에서 무리수로 다가가는 유리수열은 $\mathbb Q$ 안에서 수렴하는 부분수열이 없으므로, 이 근방을 담는 콤팩트 집합이 없다.

## 한 점 콤팩트화

$X$ 를 위상 공간, $\infty$ 를 $X$ 에 없는 점이라 하고 $X^\ast=X\cup\lbrace\infty\rbrace$ 로 둔다. $X^\ast$ 의 열린집합을 다음 두 종류로 정한다[^1].

1. $X$ 의 열린집합.
2. $C$ 가 $X$ 에서 닫혀 있고 콤팩트인 집합일 때 $(X\setminus C)\cup\lbrace\infty\rbrace$.

이 위상을 준 $X^\ast$ 를 $X$ 의 **한 점 콤팩트화(one-point compactification)** 라 한다. 직관 절의 $\mathbb R^\ast$ 는 $C=\lbrack -a,a\rbrack$ 로 둔 둘째 종류의 열린집합이 $\infty$ 의 근방을 이룬다.

두 번째 예로 자연수의 집합 $\mathbb N=\lbrace 1,2,3,\dots\rbrace$ 에 이산위상을 주자. 콤팩트 집합은 유한집합뿐이므로 $\infty$ 의 근방은 유한 개를 뺀 나머지를 담는 집합이다. $n\mapsto 1/n$, $\infty\mapsto 0$ 이 $\mathbb N^\ast$ 에서 실수의 부분공간 $\lbrace 0\rbrace\cup\lbrace 1/n:n\ge 1\rbrace$ 로 가는 위상동형이다[^1]. $0$ 의 근방이 유한 개의 $1/n$ 을 뺀 나머지를 담는 것이 $\infty$ 의 근방의 조건과 같다.

# 성질

## 콤팩트성

$X^\ast$ 는 콤팩트다. 열린 덮개 하나를 잡으면 $\infty$ 를 담는 원소가 있고, 그것은 둘째 종류 $(X\setminus C)\cup\lbrace\infty\rbrace$ 다. 남은 $C$ 는 콤팩트이므로 덮개의 유한 개 원소로 덮이고, 그것들과 처음 원소를 합치면 유한 부분덮개다.

$X$ 가 콤팩트가 아니면 $X$ 는 $X^\ast$ 에서 조밀하다. $\infty$ 의 근방 $(X\setminus C)\cup\lbrace\infty\rbrace$ 에서 $C$ 가 $X$ 전체일 수 없으므로 그 근방이 $X$ 의 점을 담는다.

## Hausdorff 조건

$X^\ast$ 가 Hausdorff 일 필요충분조건은 $X$ 가 국소 콤팩트 Hausdorff 라는 것이다[^1]. Hausdorff 조건은 [분리공리](separation-axioms.md)의 $T_2$ 다.

충분조건 쪽은 이렇다. $X$ 의 두 점은 $X$ 안의 열린집합으로 가른다. 점 $x\in X$ 와 $\infty$ 는 국소 콤팩트성에서 $x\in U\subseteq K$ 를 잡아 가른다. Hausdorff 공간의 콤팩트 집합은 닫혀 있으므로 $(X\setminus K)\cup\lbrace\infty\rbrace$ 가 열린집합이고, 이것은 $U$ 와 만나지 않는다.

필요조건 쪽은 이렇다. $X^\ast$ 가 Hausdorff 이면 부분공간 $X$ 도 Hausdorff 다. 점 $x$ 와 $\infty$ 를 가르는 열린집합 $U\ni x$ 와 $(X\setminus C)\cup\lbrace\infty\rbrace$ 가 만나지 않으면 $U\subseteq C$ 이므로 $X$ 는 국소 콤팩트다.

국소 콤팩트 정의 절의 $\mathbb Q$ 는 Hausdorff 이지만 국소 콤팩트가 아니므로 $\mathbb Q^\ast$ 는 Hausdorff 가 아니다.

## 유클리드 공간과 구면

$\mathbb R^n$ 의 한 점 콤팩트화는 $n$ 차원 구면 $S^n$ 과 위상동형이다[^1]. 직관 절의 원이 $n=1$ 인 경우이고, 북극에서 하는 입체사영의 역사상이 $\mathbb R^n$ 을 $S^n$ 에서 북극을 뺀 부분으로 보내며 북극이 $\infty$ 가 된다. $n=2$ 에서 복소평면에 $\infty$ 를 붙인 구면이 복소해석의 Riemann 구면이다.

## 유일성과 최소성

$X$ 가 국소 콤팩트 Hausdorff 이고 콤팩트가 아니라 하자. 콤팩트 Hausdorff 공간 $Y$ 가 $X$ 를 조밀한 부분공간으로 담고 $Y\setminus X$ 가 한 점이면, $Y$ 는 $X^\ast$ 와 위상동형이다[^1]. 한 점의 근방은 $Y$ 의 열린집합이고, 그 여집합은 $Y$ 의 닫힌 집합이라 콤팩트이며 $X$ 안에 들어가므로, 근방의 꼴이 $X^\ast$ 와 같아진다.

$X$ 의 Hausdorff 콤팩트화 가운데 한 점 콤팩트화는 가장 작다[^1]. 가장 큰 것은 [Stone–Čech 콤팩트화](stone-cech-compactification.md)다. 다른 Hausdorff 콤팩트화 $Y$ 가 있다고 하자. $X$ 위에서는 항등이고 $Y\setminus X$ 전체를 $\infty$ 로 보내는 사상은 $Y$ 에서 $X^\ast$ 로 가는 연속 전사다. 연속성에는 국소 콤팩트 공간 $X$ 가 $Y$ 안에서 열린집합이라는 것과, $X$ 의 콤팩트 집합 $C$ 가 $Y$ 에서 닫혀 있어 $\infty$ 의 근방의 역상 $Y\setminus C$ 가 열려 있다는 것을 쓴다.

## 무한대에서 0 이 되는 함수

$X$ 가 국소 콤팩트 Hausdorff 일 때 연속함수 $f\colon X\to\mathbb R$ 이 무한대에서 $0$ 이 된다는 것은, 모든 $\varepsilon\gt 0$ 에 대해 $\vert f\vert\ge\varepsilon$ 인 점들이 콤팩트 집합 안에 든다는 것이다. 이것은 $f(\infty)=0$ 으로 늘인 함수가 $X^\ast$ 에서 연속이라는 것과 같다. $\infty$ 의 근방에서 $\vert f\vert\lt\varepsilon$ 이라는 조건이 바로 콤팩트 집합의 바깥에서 $\vert f\vert\lt\varepsilon$ 이라는 조건이기 때문이다. $\mathbb R$ 에서 $1/(1+x^2)$ 은 이런 함수이고, 상수함수 $1$ 은 아니다.

# 활용

- 측도의 표현. [Riesz–Markov–Kakutani 표현 정리](riesz-markov-kakutani.md)는 국소 콤팩트 Hausdorff 공간에서 무한대에서 $0$ 이 되는 연속함수 공간을 다룬다. 이 공간은 한 점 콤팩트화 위에서 $\infty$ 에서 $0$ 인 연속함수의 공간과 같으므로, 콤팩트 공간의 결과를 옮겨 올 수 있다.
- 구면의 호모토피. $\mathbb R^n$ 의 한 점 콤팩트화가 $S^n$ 이므로, $\mathbb R^n$ 위에서 콤팩트 집합 밖에서 상수인 사상은 $S^n$ 에서 나가는 사상으로 볼 수 있다.

[^1]: "Alexandroff extension", Wikipedia, https://en.wikipedia.org/wiki/Alexandroff_extension. 위상의 정의, Hausdorff 일 필요충분조건, 유클리드 공간과 구면, 자연수와 수렴수열의 예, 한 점 여집합을 갖는 Hausdorff 콤팩트화의 유일성, 콤팩트화 가운데 최소성, Stone–Čech 콤팩트화와의 비교를 다룬다.

# 연관 문서

## 선수지식

- [콤팩트성](compactness.md)
- [분리공리](separation-axioms.md)

## 더 알아보기

아직 연결한 문서가 없다.

#topology #analysis
