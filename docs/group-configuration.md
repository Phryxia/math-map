# 군 배치 정리

# 개요

**군 배치 정리(group configuration theorem)** 는 원소들 사이에 '둘을 알면 셋째가 유한 개 후보로 좁혀진다' 는 관계만 주어졌을 때 그 뒤의 군 곱셈을 되찾는 정리다. 군의 원소 $g,h,x$ 로 $g,h,gh,x,hx,ghx$ 여섯 개를 만들면, $\lbrace g,h,gh\rbrace$ 처럼 둘이 셋째를 정하는 세 원소 묶음이 정확히 네 개 생긴다. 군 배치 정리는 곱셈 없이 이 관계만 같은 여섯 점이 주어지면 거기서 해석 가능한 군을 만들고, 이것으로 기하적 조건에서 군을 얻는다.

# 직관

차원(위수)이 $1$ 인 군 $G$ 를 하나 두고, 그 안에서 서로 독립인 일반 원소 $g,h,x$ 를 잡는다. 독립이라는 것은 어느 원소도 나머지 둘에 대수적이지 않다는 뜻이다. 여섯 원소를 만든다.

$$g,\quad h,\quad gh,\quad x,\quad hx,\quad ghx$$

어느 세 원소가 서로를 결정하는지 센다. $\lbrace g,h,gh\rbrace$ 에서는 둘을 알면 셋째가 나온다. $\lbrace h,x,hx\rbrace$ 도 그렇다. $ghx=g\cdot(hx)$ 이므로 $\lbrace g,hx,ghx\rbrace$ 도, $ghx=(gh)\cdot x$ 이므로 $\lbrace gh,x,ghx\rbrace$ 도 그렇다. 이런 삼중집합이 정확히 넷이고, 나머지 세 원소 집합에서는 두 원소가 셋째를 결정하지 못한다. 여섯 원소 전체는 $g,h,x$ 로 결정되므로 차원이 $3$ 이다.

이 여섯 점에서 곱셈을 지우면 남는 것은 "차원 $1$ 인 점 여섯 개, 두 원소의 대수적 폐포에 셋째가 드는 삼중집합 네 개, 전체 차원 $3$" 이라는 조건뿐이다. 군 배치 정리는 이 조건만 가진 여섯 점에서 곱셈을 되찾는다.

# 정의

## 군 배치

원소 $c$ 가 집합 $A$ 의 **대수적 폐포(algebraic closure)** $\mathrm{acl}(A)$ 에 든다는 것은, $A$ 의 원소를 매개변수로 쓰고 해가 유한 개인 논리식 가운데 $c$ 를 해로 갖는 것이 있다는 뜻이다. 유한 Morley 위수의 이론에서 위수는 [안정 이론](stable-theories.md)의 Morley 위수(Morley rank)로 잰다.

그런 이론의 모형 안의 여섯 원소 $a_1,a_2,a_3,b_1,b_2,b_3$ 이 다음 셋을 만족하면 **군 배치(group configuration)** 라 한다[^4].

- 여섯 원소 각각의 위수가 $1$ 이고 여섯 원소 전체의 위수가 $3$ 이다.
- 다음 네 삼중집합의 위수가 각각 $2$ 다. 위수가 $1$ 인 원소 셋의 위수가 $2$ 라는 것은 셋 가운데 어느 둘의 대수적 폐포에 나머지 하나가 든다는 뜻이다.

  | 삼중집합 | 직관 절의 원소 |
  | --- | --- |
  | $\lbrace a_1,a_2,a_3\rbrace$ | $g,h,gh$ |
  | $\lbrace a_2,b_1,b_2\rbrace$ | $h,x,hx$ |
  | $\lbrace a_1,b_2,b_3\rbrace$ | $g,hx,ghx$ |
  | $\lbrace a_3,b_1,b_3\rbrace$ | $gh,x,ghx$ |

- 그 밖의 세 원소 부분집합은 위수가 $3$ 이다. 곧 그 세 원소는 서로 독립이다.

여섯 원소 각각이 위 네 삼중집합 가운데 정확히 둘에 든다. 점 여섯 개와 삼중집합 네 개가 이루는 조합 구조는 사면체의 변과 면의 구조와 같다.

[복소수](complex-numbers.md)의 덧셈군 $(\mathbb C,+)$ 에서 서로 독립인 일반 원소 $g,h,x$ 를 잡으면 $g,h,g+h,x,h+x,g+h+x$ 가 군 배치다. $\lbrace g,h,g+h\rbrace$ 는 두 원소가 셋째를 정하므로 위수가 $2$ 이고, $\lbrace g,h,x\rbrace$ 는 위수가 $3$ 이다.

## 배치의 동치

두 군 배치가 **동치(equivalent)** 라는 것은 대응하는 원소끼리 서로의 대수적 폐포에 드는 것이다. 정리에서는 독립인 매개변수를 더한 뒤(base change)의 대수적 폐포로 견준다[^4]. 앞의 배치의 원소를 모두 두 배 한 $2g,2h,2g+2h,2x,2h+2x,2g+2h+2x$ 도 군 배치이고, $g$ 와 $2g$ 가 서로를 정하므로 두 배치는 동치다. 정리가 주는 결론은 배치 자체의 상등이 아니라 이 동치다.

# 성질

## 군의 해석

유한 Morley 위수 이론의 모형에 군 배치가 있으면 위수 $1$ 인 연결 군 $G$ 가 해석 가능(interpretable)하고, 독립인 매개변수를 더한 뒤 그 배치는 $G$ 의 원소 $g,h,x$ 로 직관 절처럼 만든 배치와 동치다[^1][^4]. 더 일반적인 판본은 해석 가능한 동질 공간(homogeneous space) $(G,S)$ 를 주고, 위수 $1$ 인 경우가 위의 진술이다[^4]. 안정 이론에서의 이 정리와 그 모형론적 증명은 Hrushovski 의 것이고, Zilber 는 다른 논법으로 어떤 여섯 점 배치가 군에서 온다는 것을 보았다[^5].

증명의 요지. 먼저 대응하는 원소를 서로 대수적인 원소로 바꿔, $b_2$ 가 $a_2$ 와 $b_1$ 에 대수적인 데서 그치지 않고 함수로 정해지게 만든다[^5]. 그러면 $b_1$ 을 $b_2$ 로 옮기는 정의 가능 함수 $f_{a_2}$ 가 있고, 이 함수는 $a_2$ 로 매개화된 족에 든다. 매개변수와 독립인 일반점에서 값이 같은 두 함수를 같은 싹(germ)이라 하여 묶는다[^4]. 네 삼중집합의 위수 조건에서 싹 두 개의 합성이 다시 같은 족의 싹이 된다. 합성은 결합적이고 항등 싹과 역 싹이 있으므로 싹 전체가 군을 이룬다.

안정 이론 전체에서는 결론이 타입으로 정의 가능한(type-definable) 군으로 약해진다[^1].

## 얻은 군의 아벨성

국소 모듈러 기하에서 군 배치 정리가 주는 위수 $1$ 연결 군은 [강최소 군](strongly-minimal-groups.md)(strongly minimal group)이고, 강최소 군은 아벨군이다[^2]. 증명은 강최소 군 문서에 있다. [Zilber 삼분법](zilber-trichotomy.md)의 국소 모듈러 분류는 이 아벨군에서 나눗셈환을 얻는 다음 단계로 이어진다.

## 체 배치

군 배치에서 $a_1,a_2,a_3$ 의 위수를 $2$ 로 올리고 $b_1,b_2,b_3$ 의 위수를 $1$ 로 둔 배치는 위수 $2$ 인 군이 위수 $1$ 인 집합에 작용하는 판을 준다. 그 작용이 본질적으로 $(a,b)\colon x\mapsto ax+b$ 꼴이 되어 체가 해석되며, 이 배치를 **체 배치(field configuration)** 라고도 부른다[^4]. Zariski 기하가 국소 모듈러(locally modular)가 아닐 때 대수적으로 닫힌 체가 해석된다[^3].

# 활용

- 국소 모듈러 기하의 분류. 비자명한 국소 모듈러 강최소 집합에서 군 배치를 찾고, 이 정리로 강최소 아벨군을 얻는다. 그 결과 기하는 나눗셈환 위의 아핀 기하나 사영 기하가 된다.
- 함수체 위의 Mordell–Lang. [Mordell–Lang 추측](mordell-lang.md)의 함수체 판본은 [미분적으로 닫힌 체](differentially-closed-fields.md) 안에서 [아벨 다양체](abelian-varieties.md)의 부분군을 분석하며, 삼분법을 쓰는 자리마다 군의 해석이 이 정리에서 온다.
- 미분적으로 닫힌 체의 강최소 집합. 국소 모듈러이고 비자명한 강최소 집합은 단순 아벨 다양체의 Manin 핵과 비직교하며, 그 군 구조를 얻는 데 이 정리를 쓴다[^6].

[^1]: A. Pillay, *Geometric Stability Theory* (1996), 5장. 유한 Morley 위수에서의 진술과 germ 을 합성해 군을 세우는 증명.

[^2]: J. Reineke, Minimale Gruppen, *Zeitschrift für mathematische Logik und Grundlagen der Mathematik* 21 (1975), 357–359.

[^3]: E. Hrushovski and B. Zilber, Zariski geometries, *Journal of the American Mathematical Society* 9 (1996), 1–56.

[^4]: M. Bays, 군 배치 정리 노트, https://math.mcmaster.ca/~mbays/misc/groupConfiguration/groupConfiguration.pdf

[^5]: arXiv:1909.09994, 서론.

[^6]: J. Nagloo, A. Pillay, arXiv:1112.2916.

# 연관 문서

## 선수지식

- [Zilber 삼분법](zilber-trichotomy.md)

## 더 알아보기

- [강최소 군](strongly-minimal-groups.md)

#logic #foundations #algebra #group_theory
